"""Builds the completion PDF for Assignment 4.

1. Put home.png and network.png into the "screenshots" folder
2. pip install reportlab
3. python make_pdf.py
"""
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (CondPageBreak, Image, KeepTogether, PageBreak, Paragraph,
                                Preformatted, SimpleDocTemplate, Spacer, Table, TableStyle)

HERE = Path(__file__).resolve().parent
PROJECT = HERE.parent / "assignment-4"
OUTPUT = PROJECT / "FA24-BCS-167_Assignment4.pdf"

for name, file in [("Sans", "DejaVuSans"), ("Bold", "DejaVuSans-Bold"), ("Mono", "DejaVuSansMono")]:
    pdfmetrics.registerFont(TTFont(name, str(HERE / "fonts" / f"{file}.ttf")))
pdfmetrics.registerFontFamily("Sans", normal="Sans", bold="Bold")

title = ParagraphStyle("title", fontName="Bold", fontSize=18, leading=24, spaceAfter=8)
h1 = ParagraphStyle("h1", fontName="Bold", fontSize=13, leading=17, spaceBefore=12, spaceAfter=8)
h2 = ParagraphStyle("h2", fontName="Bold", fontSize=10, leading=14, spaceBefore=8, spaceAfter=4)
body = ParagraphStyle("body", fontName="Sans", fontSize=11, leading=15, spaceAfter=5)
code = ParagraphStyle("code", fontName="Mono", fontSize=7.5, leading=9.2)
WIDTH = A4[0] - 80

STATEMENT = [
    "<b>Assignment 4 — A Real Backend: API, Database, and Login</b>",
    "Difficulty: Hard (capstone) · Covers: Lectures 16–25 (Introduction to Server-Side Programming "
    "through REST API Development and Authentication) · Folder: assignment-4/",
    "Task: Replace your products.json file from Assignment 3 with a real backend server and a real "
    "database, and add user accounts. Use whichever stack the CDF allows and you’ve practiced: "
    "Node.js/Express, Python/Django, or FastAPI, connected to PostgreSQL or MongoDB.",
    "Your backend must provide, as a genuine REST API:",
    "• GET /api/products — list all products from the database.",
    "• GET /api/products/:id — a single product’s details.",
    "• POST /api/auth/register and POST /api/auth/login — real user accounts, with passwords properly "
    "hashed (never stored in plain text), and session- or token-based authentication (Lecture 25) "
    "protecting at least one route (e.g. only a logged-in user can place an order).",
    "• POST /api/orders — accepts the current cart and creates an order record tied to the logged-in user.",
    "• Correct HTTP status codes (200, 201, 400, 401, 404, etc.) and at least one custom middleware "
    "(e.g. a request logger or the auth check itself) — both from Lectures 18–21.",
    "Update your Assignment 3 frontend to call this real API (via fetch) instead of reading the local "
    "products.json, and add simple login/register pages.",
    "Deliverables in assignment-4/: a server/ folder (your backend code, plus a short note on how to "
    "run it and what database it expects), your updated frontend, a README.md noting “same reference "
    "site as Assignment 2,” and your completion PDF (include a screenshot of a successful API call in "
    "your browser’s Network tab or Postman/Thunder Client).",
]

SCREENSHOTS = [
    ("network", "Successful API call (Network tab / Postman / Thunder Client)"),
    ("home", "Home page: products loaded from GET /api/products"),
    ("register", "Register page"),
    ("login", "Login page: wrong password rejected with 401"),
    ("order", "Order placed by a logged-in user (POST /api/orders, 201)"),
]

CODE_FILES = [
    "server/package.json", "server/.env.example", "server/server.js", "server/app.js",
    "server/config/db.js", "server/models/Product.js", "server/models/User.js", "server/models/Order.js",
    "server/middleware/logger.js", "server/middleware/auth.js", "server/middleware/errorHandler.js",
    "server/routes/products.js", "server/routes/auth.js", "server/routes/orders.js",
    "server/controllers/productController.js", "server/controllers/authController.js",
    "server/controllers/orderController.js", "server/seed.js",
    "frontend/js/api.js", "frontend/js/auth.js", "frontend/js/cart.js", "frontend/js/products.js",
    "frontend/js/cart-page.js", "frontend/js/checkout.js",
    "frontend/login.html", "frontend/register.html", "frontend/index.html", "frontend/product.html",
    "frontend/cart.html", "frontend/style.css",
]


def wrap(text, limit=104):
    """Hard-wraps long code lines so nothing runs off the page."""
    out = []
    for line in text.replace("\t", "    ").rstrip().split("\n"):
        while len(line) > limit:
            cut = line.rfind(" ", limit // 2, limit)
            cut = cut if cut > 0 else limit
            out.append(line[:cut])
            line = "    " + line[cut:].lstrip()
        out.append(line)
    return "\n".join(out)


def screenshot(stem, caption):
    found = [p for ext in ("png", "jpg", "jpeg") for p in [HERE / "screenshots" / f"{stem}.{ext}"] if p.exists()]
    if found:
        w, h = ImageReader(str(found[0])).getSize()
        scale = min(WIDTH / w, 330 / h)
        picture = Image(str(found[0]), width=w * scale, height=h * scale)
    else:
        picture = Table([[f"ADD SCREENSHOT: screenshots/{stem}.png, then run make_pdf.py again"]],
                        colWidths=[WIDTH], rowHeights=[150])
        picture.setStyle(TableStyle([
            ("BOX", (0, 0), (-1, -1), 1.5, colors.red, None, (6, 4)),
            ("FONTNAME", (0, 0), (-1, -1), "Bold"), ("TEXTCOLOR", (0, 0), (-1, -1), colors.red),
            ("ALIGN", (0, 0), (-1, -1), "CENTER"), ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ]))
    return KeepTogether([Paragraph(escape(caption), h2), picture, Spacer(1, 10)]), bool(found)


story = [
    Paragraph("Web Technologies (CSC336) — Assignment 4", title),
    Paragraph("<b>Name:</b> Attiq ur Rehman<br/><b>Roll number:</b> FA24-BCS-167<br/>"
              "<b>Reference site:</b> https://soundpeats.pk/ (same as Assignment 2)<br/>"
              "<b>Stack:</b> Node.js, Express, MongoDB (Mongoose), bcrypt, JWT", body),
    Paragraph("Assignment statement", h1),
    *[Paragraph(text, body) for text in STATEMENT],
    PageBreak(),
    Paragraph("Screenshots", h1),
]
missing = []
for stem, caption in SCREENSHOTS:
    block, found = screenshot(stem, caption)
    story.append(block)
    if not found:
        missing.append(stem)

log = (HERE / "server-log.txt").read_text(encoding="utf-8")
story += [CondPageBreak(300), Paragraph("Request logger output (custom middleware) from an API test run", h2),
          Preformatted(wrap(log), code), PageBreak(), Paragraph("Code", h1)]
for name in CODE_FILES:
    story += [CondPageBreak(80), Paragraph(name, h2),
              Preformatted(wrap((PROJECT / name).read_text(encoding="utf-8")), code)]


def footer(canvas, doc):
    canvas.setFont("Sans", 8)
    canvas.drawString(40, 24, "Attiq ur Rehman · FA24-BCS-167 · Assignment 4")
    canvas.drawRightString(A4[0] - 40, 24, f"Page {doc.page}")


SimpleDocTemplate(str(OUTPUT), pagesize=A4, leftMargin=40, rightMargin=40, topMargin=40, bottomMargin=44,
                  title="Assignment 4 - Attiq ur Rehman", author="Attiq ur Rehman"
                  ).build(story, onFirstPage=footer, onLaterPages=footer)
print(f"Created {OUTPUT}")
if missing:
    print("Still missing screenshots:", ", ".join(missing))
