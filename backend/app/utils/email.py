from datetime import datetime, timezone
import json
from pathlib import Path


def persist_contact_message(payload: dict) -> Path:
	storage_dir = Path(__file__).resolve().parents[2] / "data"
	storage_dir.mkdir(parents=True, exist_ok=True)
	file_path = storage_dir / "contact_messages.jsonl"

	record = {
		"createdAt": datetime.now(timezone.utc).isoformat(),
		**payload,
	}
	with file_path.open("a", encoding="utf-8") as handle:
		handle.write(json.dumps(record) + "\n")

	return file_path
