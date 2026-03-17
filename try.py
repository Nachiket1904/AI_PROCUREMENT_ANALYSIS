from PIL import Image
import imageio

frames = []
im = Image.open("procureai_verification_1772961236956.webp")

try:
    while True:
        frames.append(im.copy())
        im.seek(im.tell() + 1)
except EOFError:
    pass

imageio.mimsave("output.mp4", frames, fps=10)