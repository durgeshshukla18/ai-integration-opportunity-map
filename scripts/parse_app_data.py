import os
import json
import re

def parse_and_populate():
    filepath = "/Users/durgeshshukla/.gemini/antigravity-ide/brain/c740c62d-04cb-457f-9b44-6c6b2c668d61/.system_generated/steps/664/content.md"
    if not os.path.exists(filepath):
        print(f"File not found: {filepath}")
        return

    with open(filepath, "r") as f:
        content = f.read()

    # Find the JSON block
    match = re.search(r'<script id="app-data" type="application/json">(.*?)</script>', content, re.DOTALL)
    if not match:
        print("Could not find app-data script tag in the content.")
        return

    json_str = match.group(1).strip()
    try:
        apps_data = json.loads(json_str)
    except Exception as e:
        print(f"Failed to parse JSON: {e}")
        # Print a small part of it around the error
        return

    print(f"Successfully parsed JSON. Total apps: {len(apps_data)}")

    # Format into InputApp schema
    input_apps = []
    for idx, app in enumerate(apps_data, start=1):
        input_apps.append({
            "id": idx,
            "name": app.get("name"),
            "category": app.get("category"),
            "website_hint": app.get("website")
        })

    # Save to data/input/apps.json
    out_path = "data/input/apps.json"
    with open(out_path, "w") as out:
        json.dump(input_apps, out, indent=2)
    print(f"Saved {len(input_apps)} apps to {out_path}")

    # Also display some of the Category 10 apps to make sure it looks correct
    cat_10_apps = [app for app in input_apps if app["id"] > 90]
    print("Category 10 Apps (91-100):")
    for app in cat_10_apps:
        print(f"  {app['id']}: {app['name']} ({app['website_hint']}) - {app['category']}")

if __name__ == "__main__":
    parse_and_populate()
