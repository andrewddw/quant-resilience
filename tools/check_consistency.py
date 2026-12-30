import json
import sys
import os
from pathlib import Path

def main():
    print("CRS-Lite Consistency Checker v0.1")
    print("---------------------------------")
    
    try:
        import jsonschema
    except ImportError:
        print("Error: 'jsonschema' library not found. Run: pip install jsonschema")
        sys.exit(1)

    # Paths
    base_dir = Path(".")
    projects_file = base_dir / "projects.json"
    schema_file = base_dir / "docs" / "specs" / "CRS-Schema-v0.1.json"

    if not projects_file.exists() or not schema_file.exists():
        print("❌ Error: projects.json or schema file is missing.")
        sys.exit(1)

    try:
        with open(projects_file, 'r', encoding='utf-8') as f:
            projects_registry = json.load(f)
        with open(schema_file, 'r', encoding='utf-8') as f:
            schema = json.load(f)
    except Exception as e:
        print(f"❌ Error loading registry or schema: {e}")
        sys.exit(1)

    errors = []
    validated_count = 0

    print(f"Checking {len(projects_registry)} projects...\n")

    for entry in projects_registry:
        proj_id = entry.get("id", "unknown")
        url = entry.get("disclosure_url", "")
        file_path = base_dir / url

        if not file_path.exists():
            errors.append(f"[{proj_id}] File not found: {url}")
            continue

        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                data = json.load(f)
            
            jsonschema.validate(instance=data, schema=schema)
            
            if data.get("project", {}).get("id") != proj_id:
                errors.append(f"[{proj_id}] ID mismatch: registry says '{proj_id}', file says '{data.get('project', {}).get('id')}'")

            validated_count += 1
            print(f"✅ {proj_id}: OK")
        except json.JSONDecodeError:
            errors.append(f"[{proj_id}] Invalid JSON format in {url}")
        except Exception as e:
            errors.append(f"[{proj_id}] Validation error: {str(e)}")

    print("\n---------------------------------")
    if not errors:
        print("✨ ALL SYSTEMS GO: Infrastructure is consistent.")
        sys.exit(0)
    else:
        print(f"❌ Found {len(errors)} consistency errors:")
        for err in errors:
            print(f" - {err}")
        sys.exit(1)

if __name__ == "__main__":
    main()
