import json
import sys
import os

def main():
    print("CRS-Lite Disclosure Validator v0.1")
    print("---------------------------------")
    
    if len(sys.argv) < 3:
        print("Usage: python validator.py <schema_path> <disclosure_path>")
        sys.exit(1)

    schema_path = sys.argv[1]
    disclosure_path = sys.argv[2]

    try:
        import jsonschema
    except ImportError:
        print("Error: 'jsonschema' library not found.")
        print("Please install it using: pip install jsonschema")
        sys.exit(1)

    try:
        with open(schema_path, 'r', encoding='utf-8') as f:
            schema = json.load(f)
        with open(disclosure_path, 'r', encoding='utf-8') as f:
            disclosure = json.load(f)
        
        jsonschema.validate(instance=disclosure, schema=schema)
        print(f"✅ Successfully validated: {disclosure_path}")
    except FileNotFoundError as e:
        print(f"❌ File not found: {e.filename}")
        sys.exit(1)
    except json.JSONDecodeError as e:
        print(f"❌ Invalid JSON format in one of the files: {e}")
        sys.exit(1)
    except Exception as e:
        print(f"❌ Validation failed: {str(e)}")
        sys.exit(1)

if __name__ == "__main__":
    main()
