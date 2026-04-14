import os
import re
from datetime import date
from bs4 import BeautifulSoup
from markdownify import markdownify as md

EXCLUDE_CLASSES = ["nav", "footer", "cta-split"]
EXCLUDE_PREFIX = "ghl"
EXCLUDE_TAGS = ["nav", "footer", "script", "style", "noscript", "iframe"]

FRONTMATTER_TEMPLATE = """---
title: {title}
description: {description}
url: {url}
last_updated: {last_updated}
---
"""

def clean_markdown(md_text):
    # Collapse 3+ blank lines
    md_text = re.sub(r"(\n\s*){3,}", "\n\n", md_text)
    # Remove standalone step numbers (01, 02, etc.)
    md_text = re.sub(r"^0[1-9]$", "", md_text, flags=re.MULTILINE)
    # Remove bullet separator characters
    md_text = re.sub(r"^[-•]+\s*$", "", md_text, flags=re.MULTILINE)
    # Remove empty image alt tags
    md_text = re.sub(r"!\[\]\([^)]+\)", "", md_text)
    return md_text.strip()

def extract_meta(soup, page_path):
    title = soup.title.string.strip() if soup.title else os.path.basename(page_path)
    desc_tag = soup.find("meta", attrs={"name": "description"})
    description = desc_tag["content"].strip() if desc_tag and desc_tag.has_attr("content") else ""
    url = f"https://inkubate.co.ke{page_path.replace('frontend/public', '').replace('index.html', '')}"
    return title, description, url

def should_exclude(tag):
    if tag.name in EXCLUDE_TAGS:
        return True
    classes = tag.get("class", [])
    if any(cls in EXCLUDE_CLASSES or cls.startswith(EXCLUDE_PREFIX) for cls in classes):
        return True
    return False

def remove_excluded(soup):
    for tag in soup.find_all(should_exclude):
        tag.decompose()
    # Remove chat widgets (common ids/classes)
    for sel in ["#hubspot-messages-iframe-container", "#chat-widget", ".chat-widget"]:
        for tag in soup.select(sel):
            tag.decompose()
    return soup

def remove_empty_wrappers(soup):
    for tag in soup.find_all(["div", "span"]):
        if not tag.text.strip() and not tag.find_all("img"):
            tag.decompose()
    return soup

def process_html_file(html_path):
    with open(html_path, "r", encoding="utf-8") as f:
        soup = BeautifulSoup(f, "html.parser")
    title, description, url = extract_meta(soup, html_path)
    soup = remove_excluded(soup)
    soup = remove_empty_wrappers(soup)
    body = soup.body or soup
    markdown = md(str(body), heading_style="ATX")
    markdown = clean_markdown(markdown)
    frontmatter = FRONTMATTER_TEMPLATE.format(
        title=title,
        description=description,
        url=url,
        last_updated=date.today().isoformat()
    )
    return frontmatter + "\n" + markdown

def main():
    for root, dirs, files in os.walk("frontend/public"):
        for file in files:
            if file == "index.html" and not any(x in root for x in ["404", "thanks"]):
                html_path = os.path.join(root, file)
                md_path = os.path.join(root, "index.md")
                md_content = process_html_file(html_path)
                with open(md_path, "w", encoding="utf-8") as f:
                    f.write(md_content)
                print(f"Wrote {md_path}")

if __name__ == "__main__":
    main()
