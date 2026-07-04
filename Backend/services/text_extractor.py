import pdfplumber
import easyocr
import io

# Initializing reader 
reader = easyocr.Reader(['en'], gpu=False) 

def extract_text_from_file(file):
    # Resetting the file pointer to the beginning of the stream
    file.file.seek(0)
    content = file.file.read()
    filename = file.filename.lower()
    
    if filename.endswith(".pdf"):
        return extract_from_pdf(content)
    else:
        return extract_from_image(content)

def extract_from_pdf(content: bytes) -> str:
    text = ""
    with pdfplumber.open(io.BytesIO(content)) as pdf:
        for page in pdf.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text + "\n"
    return text

def extract_from_image(content: bytes) -> str:
    # EasyOCR takes the bytes directly, detail=0 returns a simple list of strings
    results = reader.readtext(content, detail=0)
    return " ".join(results)