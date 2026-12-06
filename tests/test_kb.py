import json
from pathlib import Path
from unittest import TestCase
from unittest.mock import patch
import build

class KnowledgeBase(TestCase):
    def test_output_matches_sources(self):
        db=build.load()
        self.assertEqual(db, json.loads((build.BASE/"data"/"knowledge.json").read_text(encoding="utf-8")))
        self.assertEqual([],db["stats"]["unlinked"])
        self.assertEqual(db["stats"]["sources"],db["stats"]["used_sources"])
    def test_no_model_credit_leak(self):
        db=build.load()
        hits=[r for r in db["relations"] if r["subject"]=="orrick"]
        self.assertEqual(["mini-figures"],[r["object"] for r in hits])
    def test_interpretation_not_fact(self):
        db=build.load()
        self.assertEqual({"研究解释"},{r["kind"] for r in db["relations"] if r["predicate"]=="可比较"})
    def test_reject_dangling_edge(self):
        read=build.read
        def bad(name,cols):
            rows=read(name,cols)
            if name=="relations":
                rows[0]["object"]="nonexistent"
            return rows
        with patch.object(build,"read",bad), self.assertRaisesRegex(ValueError,"dangling"):
            build.load()
    def test_reject_invalid_evidence(self):
        read=build.read
        def bad(name,cols):
            rows=read(name,cols)
            if name=="units":
                rows[0]["evidence"]="not-a-source@a location"
            return rows
        with patch.object(build,"read",bad), self.assertRaisesRegex(ValueError,"Invalid evidence"):
            build.load()
