from PIL import Image
import colorsys

def shift_hue(image_path, output_path, shift_amount):
    img = Image.open(image_path).convert("RGBA")
    data = img.getdata()

    new_data = []
    # electric blue target hue
    target_hue = 202 / 360.0
    
    for item in data:
        r, g, b, a = item
        # If it's mostly black, keep it
        if r < 20 and g < 20 and b < 20:
            new_data.append(item)
            continue
            
        h, s, v = colorsys.rgb_to_hsv(r / 255.0, g / 255.0, b / 255.0)
        
        # We know the gold has some hue, we'll force the hue to electric blue
        # and maybe boost saturation a tiny bit
        h = target_hue
        s = min(1.0, s * 1.5) # Neon boost
        
        rl, gl, bl = colorsys.hsv_to_rgb(h, s, v)
        new_data.append((int(rl * 255), int(gl * 255), int(bl * 255), a))

    img.putdata(new_data)
    img.save(output_path, "PNG")

if __name__ == "__main__":
    shift_hue(r"C:\Users\manis\.gemini\antigravity\brain\2faec6a6-ffc0-4f22-80b8-c248dabd9d4a\media__1775598479248.jpg", r"d:\STUD_MAN\public\logo.png", 0)
    print("DONE")
