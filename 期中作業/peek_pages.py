import os
import re

files = [f"{i}.html" for i in range(1, 9)]
results = []

for file in files:
    try:
        with open(file, 'r', encoding='utf-8') as f:
            content = f.read()
            title_match = re.search(r'<title>(.*?)</title>', content, re.IGNORECASE)
            h1_match = re.search(r'<h1.*?>(.*?)</h1>', content, re.IGNORECASE | re.DOTALL)
            h2_match = re.search(r'<h2.*?>(.*?)</h2>', content, re.IGNORECASE | re.DOTALL)
            
            title = title_match.group(1).strip() if title_match else "No Title"
            h1 = h1_match.group(1).strip() if h1_match else "No H1"
            h2 = h2_match.group(1).strip() if h2_match else "No H2"
            
            # Clean up HTML tags in h1/h2
            h1 = re.sub(r'<.*?>', '', h1).replace('\n', ' ').strip()
            h2 = re.sub(r'<.*?>', '', h2).replace('\n', ' ').strip()
            
            results.append(f"{file}: Title='{title}', H1='{h1}', H2='{h2}'")
    except Exception as e:
        results.append(f"{file}: Error reading - {str(e)}")

for res in results:
    print(res)
