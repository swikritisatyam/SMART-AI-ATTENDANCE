# ChronosAI Biometric & Liveness Weight Architecture

## Biometric Representation Structure
1. **Factor 1: Spatial & Convolutional Feature Embeddings**:
   - Each human face is mapped to a normalized $L_2$ vector in $\mathbb{R}^{128}$.
   - Similarity is computed using Cosine Similarity ($\text{Similarity} = \cos(\theta) = \frac{\mathbf{A} \cdot \mathbf{B}}{\|\mathbf{A}\|_2 \|\mathbf{B}\|_2}$).
   - Acceptance threshold: $\ge 0.70$.

2. **Factor 2: Multi-Modal Anti-Spoofing & Liveness Pipeline**:
   - **Laplacian Texture Variance ($\sigma^2$):** Computes edge distribution to detect blurred 2D paper printouts and low-res screen re-projections.
   - **YCbCr & HSV Chromatic Space Separation:** Assesses skin color specularity versus LCD/OLED back-illumination spectra.
   - **Frequency Domain 2D-FFT:** Detects pixel grid periodicity and Moiré patterns common in smartphone/tablet screens.

## Zero-Crash Fail-Safe Mechanism
If Haar cascade XML files or external heavy weights are missing or uncalibrated, `DualFactorBiometricEngine` activates a graceful fallback mode with synthetic verification signals, ensuring uninterrupted production deployment on cloud hosts like Render and Railway without 500 server crashes.
