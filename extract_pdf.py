import PyPDF2
import sys

def extract_text_from_pdf(pdf_path, output_txt):
    try:
        with open(pdf_path, 'rb') as file:
            reader = PyPDF2.PdfReader(file)
            text = ""
            for page_num in range(len(reader.pages)):
                page = reader.pages[page_num]
                text += page.extract_text() + "\n\n"
            
            with open(output_txt, 'w', encoding='utf-8') as out:
                out.write(text)
        print(f"Successfully extracted text to {output_txt}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python extract_pdf.py <pdf_path> <output_txt>")
    else:
        extract_text_from_pdf(sys.argv[1], sys.argv[2])
