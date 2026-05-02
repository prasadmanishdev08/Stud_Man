from PIL import Image

def colorize(image_path, output_path):
    img = Image.open(image_path).convert("RGBA")
    data = img.getdata()

    new_data = []
    # electric blue target #44A2DA (68, 162, 218)
    tr, tg, tb = 68, 162, 218
    
    for item in data:
        r, g, b, a = item
        # Luma
        l = (r + g + b) / 3.0
        
        # Kill watermarks
        if l < 40:
            new_data.append((0, 0, 0, a))
        else:
            # Scale brightness against our target blue color. 
            # If l=255, it becomes exactly tr, tg, tb.
            # If l is less, it's a darker blue.
            factor = l / 255.0
            new_data.append((int(tr * factor), int(tg * factor), int(tb * factor), a))

    img.putdata(new_data)
    img.save(output_path, "PNG")

if __name__ == "__main__":
    colorize(r"C:\Users\manis\.gemini\antigravity\brain\2faec6a6-ffc0-4f22-80b8-c248dabd9d4a\media__1775598693136.jpg", r"d:\STUD_MAN\public\logo.png")
    print("DONE")
