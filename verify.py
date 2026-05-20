import re
import os

def main():
    current_dir = os.path.dirname(os.path.abspath(__file__))
    
    # 1. Read index.html IDs
    html_path = os.path.join(current_dir, 'index.html')
    with open(html_path, 'r', encoding='utf-8') as f:
        html_content = f.read()
    
    html_ids = set(re.findall(r'id=["\']([^"\']+)["\']', html_content))
    print(f"Parsed {len(html_ids)} unique IDs from index.html.")
    
    # 2. Read app.js IDs
    app_js_path = os.path.join(current_dir, 'app.js')
    with open(app_js_path, 'r', encoding='utf-8') as f:
        app_js_content = f.read()
        
    app_js_ids = set(re.findall(r'document\.getElementById\(\s*["\']([^"\']+)["\']\s*\)', app_js_content))
    print(f"Parsed {len(app_js_ids)} unique IDs requested by getElementById in app.js.")
    
    # 3. Find requested IDs that are missing in HTML
    missing_count = 0
    for js_id in app_js_ids:
        if js_id not in html_ids:
            print(f"ERROR: ID '{js_id}' is requested in app.js but does not exist in index.html!")
            missing_count += 1
            
    if missing_count == 0:
        print("SUCCESS: All getElementById targets exist in index.html!")
    else:
        print(f"FAILED: Found {missing_count} missing IDs in index.html.")

if __name__ == "__main__":
    main()
