import os

def revert_branding(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Logo replacements
    content = content.replace('href="assets/img/demo_logo.png" rel="icon"', 'href="assets/img/logo2.png" rel="icon"')
    content = content.replace('href="assets/img/demo_logo.png" rel="apple-touch-icon"', 'href="assets/img/logo2.png" rel="apple-touch-icon"')
    content = content.replace('src="assets/img/demo_logo.png"', 'src="assets/img/logo1.png"')

    # Name replacements
    content = content.replace('Adhar Engineers Co', 'ADHAR ENGINEERS')
    content = content.replace('Adhar Engineers Co', 'Adhar Engineers')

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

for fn in ['index.html', 'Products.html', 'assets/js/main.js']:
    if os.path.exists(fn):
        revert_branding(fn)

print("Branding reverted successfully.")
