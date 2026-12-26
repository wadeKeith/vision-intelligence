"""Recompute the small masked-patch experiment used by the JEPA article.

Run from the repository root with torch 2.7.1, transformers 5.13.0, Pillow 12.3.0
and numpy 2.2.6. Optionally pass a local snapshot directory as the first argument.
"""
import json
from pathlib import Path
import sys

import numpy as np
from PIL import Image
import torch
from torch.nn.functional import cosine_similarity
from transformers import VJEPA2Model

MODEL = "facebook/vjepa2-vitl-fpc64-256"
REVISION = "b3c1679b7c34d3255ef3547f27c7b226aefab26f"
ASSETS = Path("assets")
NAMES = ["kingfisher", "tram", "sail"]


def read_image(name):
    image = Image.open(ASSETS / f"{name}.webp").convert("RGB")
    w, h = image.size
    s = min(w, h)
    left, top = (w - s) // 2, (h - s) // 2
    square = image.crop((left, top, left + s, top + s))
    return torch.from_numpy(np.array(square.resize((256, 256), Image.Resampling.BILINEAR))).float()


def alternatives(source, donor, lo, hi):
    """Make two distractors and repeat them with one original token around the rim."""
    batch = source.repeat(5, 1, 1, 1)
    batch[1, lo:hi, lo:hi] = source[lo:hi, lo:hi].flip(1)
    batch[2, lo:hi, lo:hi] = donor[lo:hi, lo:hi]
    inner = slice(lo + 16, hi - 16)
    batch[3:5, inner, inner] = batch[1:3, inner, inner]
    return batch


def seam_cost(x, a, b):
    edges = [
        x[:, a, a:b] - x[:, a-1, a:b], x[:, b-1, a:b] - x[:, b, a:b],
        x[:, a:b, a] - x[:, a:b, a-1], x[:, a:b, b-1] - x[:, a:b, b],
    ]
    return torch.cat(edges, 1).abs().mean((1, 2))


@torch.inference_mode()
def probe(model, image, donor, size):
    m = (16 - size) // 2
    mask = torch.zeros(16, 16, dtype=torch.bool)
    mask[m:-m, m:-m] = True
    ids = torch.arange(256)
    visible, hidden = ids[~mask.flatten()], ids[mask.flatten()]
    lo, hi = m * 16, 256 - m * 16
    batch = alternatives(image, donor, lo, hi)
    costs = seam_cost(batch, lo, hi)
    inner_costs = seam_cost(batch, lo + 16, hi - 16)
    torch.testing.assert_close(costs[3:], costs[0].expand(2), rtol=0, atol=0)
    x = (batch / 255.0 - torch.tensor([.485, .456, .406])) / torch.tensor([.229, .224, .225])
    # A single still is repeated to fill one temporal tubelet.
    frames = x.permute(0, 3, 1, 2).unsqueeze(1).repeat(1, 2, 1, 1, 1)
    encoder = model.encoder
    tokens = encoder.embeddings(frames)

    # Remove the target BEFORE any encoder attention, preserving RoPE coordinates.
    context = tokens[:, visible]
    torch.testing.assert_close(context, context[:1].expand_as(context), atol=0, rtol=0)
    # Run each context at batch size one to avoid changes in CPU matrix tiling.
    def predict_one(row):
        for block in encoder.layer:
            row = block(row, position_mask=visible[None])[0]
        packed = torch.zeros_like(tokens[:1])
        packed[:, visible] = encoder.layernorm(row)
        return model.predictor(packed, [visible[None]], [hidden[None]]).last_hidden_state

    pred = torch.cat([predict_one(row) for row in context.split(1)])
    torch.testing.assert_close(pred, pred[:1].expand_as(pred), atol=0, rtol=0)

    # Only the scoring branch sees each complete candidate.
    targets = torch.cat([encoder(f).last_hidden_state[:, hidden] for f in frames.split(1)])
    similarity = cosine_similarity(pred[:1], targets, dim=-1)
    assert torch.isfinite(similarity).all()
    return {
        "cosine": [round(v, 6) for v in similarity.mean(1).tolist()],
        "seam": [round(v, 4) for v in costs.tolist()],
        "inner_seam": [round(v, 4) for v in inner_costs.tolist()],
        "cells": (similarity * 1000).round().int().tolist(),
        "max_prediction_delta": (pred - pred[:1]).abs().max().item(),
    }


if __name__ == "__main__":
    torch.set_num_threads(6)
    source = sys.argv[1] if len(sys.argv) > 1 else MODEL
    model = VJEPA2Model.from_pretrained(source, revision=REVISION, use_safetensors=True).eval()
    images = [read_image(name) for name in NAMES]
    results = {}
    for i, name in enumerate(NAMES):
        results[name] = {}
        for size in (6, 10, 14):
            result = probe(model, images[i], images[(i + 1) % len(images)], size)
            results[name][size] = result
            print(name, size, result["cosine"], result["seam"], result["max_prediction_delta"], flush=True)
    (ASSETS / "experiment" / "jepa.json").write_text(json.dumps(results, separators=(",", ":")) + "\n")
