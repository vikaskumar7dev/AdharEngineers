import re

with open('Products.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Add Tailwind
tailwind_script = """  <!-- Tailwind CSS & Config -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            primary: '#0f172a',
            secondary: '#3b82f6',
            accent: '#38bdf8'
          },
          fontFamily: {
            sans: ['Inter', 'sans-serif'],
          }
        }
      }
    }
  </script>
</head>"""
html = html.replace('</head>', tailwind_script)

# Header replacement
old_header = r'<!-- ======= Header ======= -->([\s\S]*?)<!-- End Header -->'
new_header = """<!-- ======= Header ======= -->
  <header id="header"
    class="fixed-top d-flex align-items-center backdrop-blur-md bg-white/90 border-b border-gray-100 shadow-sm transition-all duration-300 py-3">
    <div class="container d-flex align-items-center justify-content-between">

      <div class="logo d-flex align-items-center gap-3">
        <a href="index.html"><img src="assets/img/demo_logo.png" alt="Adhar Engineers Co Logo"
            class="img-fluid h-12 hover:scale-105 transition-transform duration-300"></a>
        <h1 class="d-inline text-2xl font-bold tracking-tight"><a href="index.html"
            class="bg-clip-text text-transparent bg-gradient-to-r from-blue-800 to-blue-500">Adhar Engineers Co</a></h1>
      </div>

      <div class="d-none d-lg-flex align-items-center gap-4">
        <a class="px-5 py-2 rounded-full font-medium transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-sm"
          href="#">Company Profile</a>
        <a class="px-5 py-2 rounded-full font-medium transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-white border border-blue-100 text-blue-700 text-sm shadow-sm"
          target="_blank" href="tel:8700009406">+91 8700009406</a>
      </div>

      <nav id="navbar" class="navbar ml-auto lg:ml-0">
        <ul class="d-flex align-items-center gap-6 font-medium text-slate-700">
          <li><a class="nav-link scrollto hover:text-blue-600 transition-colors" href="index.html">Home</a></li>
          <li><a class="nav-link scrollto hover:text-blue-600 transition-colors" href="index.html#about">About</a></li>
          <li><a class="nav-link scrollto active text-blue-600 font-bold" href="Products.html">Products</a></li>
          <li><a class="nav-link scrollto hover:text-blue-600 transition-colors" href="index.html#team">Team</a></li>
          <li><a class="nav-link scrollto hover:text-blue-600 transition-colors" href="index.html#contact">Contact</a></li>
        </ul>
        <i class="bi bi-list mobile-nav-toggle text-2xl text-slate-800 cursor-pointer pl-4"></i>
      </nav>

    </div>
  </header><!-- End Header -->"""
html = re.sub(old_header, new_header, html)

# Footer Replacement
old_footer = r'<!-- ======= Footer ======= -->([\s\S]*?)<!-- End Footer -->'
new_footer = """<!-- ======= Footer ======= -->
  <footer id="footer" class="bg-slate-900 border-t border-slate-800 pt-16 pb-8">
    <div class="container text-center">
      <div class="flex justify-center mb-6">
        <a href="index.html"><img src="assets/img/demo_logo.png" alt="" class="img-fluid rounded hover:scale-105 transition-transform duration-300" style="width:220px;"></a>
      </div>
      <p class="text-slate-400 max-w-3xl mx-auto leading-relaxed mb-8">Adhar Engineers Co Co. is a specialist in offering custom solutions to meet the material handling needs of many sectors. The company has more than three decades of experience in developing and producing material handling equipment and conveyor.</p>
      
      <div class="social-links flex justify-center gap-4 mb-8">
        <a href="#" class="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1"><i class="bx bxl-twitter"></i></a>
        <a href="#" class="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1"><i class="bx bxl-facebook"></i></a>
        <a href="#" class="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1"><i class="bx bxl-instagram"></i></a>
        <a href="#" class="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1"><i class="bx bxl-linkedin"></i></a>
      </div>
      
      <div class="text-slate-500 text-sm">
        &copy; Copyright <strong class="text-slate-300">Adhar Engineers Co</strong>. All Rights Reserved
      </div>
    </div>
  </footer><!-- End Footer -->"""
html = re.sub(old_footer, new_footer, html)

# Portfolio section main title
html = html.replace('<section id="services" class="portfolio mt-5">', '<section id="portfolio" class="portfolio py-24 bg-slate-50/50">')
html = html.replace('<main id="main" class="mt-5">', '<main id="main" class="pt-20">')

old_title = r'<div class="section-title"[^>]*>[\s\S]*?</div>'
new_title = """<div class="text-center mb-12" data-aos="zoom-out">
          <h2 class="text-sm font-bold tracking-[0.2em] text-blue-600 uppercase mb-3 drop-shadow-sm">Products</h2>
          <p class="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Our Full Inventory</p>
        </div>"""
html = re.sub(old_title, new_title, html)

# Filters
old_filters = r'<ul id="portfolio-flters"[^>]*>([\s\S]*?)</ul>'
new_filters = """<ul id="portfolio-flters" class="d-flex justify-content-center gap-2 md:gap-4 flex-wrap mb-12" data-aos="fade-up">
          <li data-filter="*" class="filter-active px-5 py-2.5 rounded-full cursor-pointer transition-all duration-300 bg-white border border-slate-200 text-slate-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 hover:-translate-y-1 hover:shadow-md font-medium shadow-sm">All</li>
          <li data-filter=".filter-Roller-Conveyor" class="px-5 py-2.5 rounded-full cursor-pointer transition-all duration-300 bg-white border border-slate-200 text-slate-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 hover:-translate-y-1 hover:shadow-md font-medium shadow-sm">Roller Conveyor</li>
          <li data-filter=".filter-Chain-Conveyor" class="px-5 py-2.5 rounded-full cursor-pointer transition-all duration-300 bg-white border border-slate-200 text-slate-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 hover:-translate-y-1 hover:shadow-md font-medium shadow-sm">Chain Conveyor</li>
          <li data-filter=".filter-Belt-Conveyor" class="px-5 py-2.5 rounded-full cursor-pointer transition-all duration-300 bg-white border border-slate-200 text-slate-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 hover:-translate-y-1 hover:shadow-md font-medium shadow-sm">Belt Conveyor</li>
          <li data-filter=".filter-Bucket-Elevator" class="px-5 py-2.5 rounded-full cursor-pointer transition-all duration-300 bg-white border border-slate-200 text-slate-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 hover:-translate-y-1 hover:shadow-md font-medium shadow-sm">Bucket Elevator</li>
        </ul>"""
html = re.sub(old_filters, new_filters, html)

# Portfolio items
def replacer(match):
    filter_class = match.group(1).strip()
    img_src = match.group(2).strip()
    title = match.group(3).strip()
    category = match.group(4).strip()
    lightbox_link = match.group(5).strip()
    
    return f'''<div class="col-lg-4 col-md-6 portfolio-item {filter_class} mb-6">
            <div class="portfolio-wrap bg-white rounded-3xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(59,130,246,0.15)] transition-all duration-500 group border border-slate-100 h-full">
              <div class="portfolio-img relative overflow-hidden aspect-[4/3]">
                <img src="{img_src}" class="img-fluid w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="">
                <div class="portfolio-links absolute inset-0 bg-gradient-to-t from-blue-900/80 via-blue-900/20 to-transparent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  <a href="{lightbox_link}" data-gallery="portfolioGallery" class="portfolio-lightbox w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white text-2xl mx-2 hover:bg-blue-600 transition-all duration-300" title="{title}"><i class="bx bx-plus"></i></a>
                </div>
              </div>
              <div class="portfolio-info p-6">
                <p class="text-xs text-blue-600 font-bold uppercase tracking-[0.15em] mb-2">{category}</p>
                <h4 class="text-xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{title}</h4>
              </div>
            </div>
          </div>'''

# This regex matches the entire block of each portfolio item
item_pattern = r'<div class="col-lg-3 col-md-3 portfolio-item([^"]+)">\s*<div class="portfolio-img"><img src="([^"]+)"[^>]*>[\s\S]*?<div class="portfolio-info">\s*<h4>([^<]+)</h4>\s*<p>([^<]+)</p>[\s\S]*?<a href="([^"]+)"[^>]*>[\s\S]*?</div>\s*</div>'
html = re.sub(item_pattern, replacer, html)

with open('Products.html', 'w', encoding='utf-8') as f:
    f.write(html)
print("Migration completed.")
