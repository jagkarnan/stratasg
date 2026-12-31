import unittest
from ai_visibility import score
from search_audit import Page


class SampleTest(unittest.TestCase):
    def test_mention_without_citation(self):
        result = score("OpenAI", {"status": "completed", "output": [
            {"type": "web_search_call", "status": "completed"},
            {"type": "message", "content": [{"type": "output_text", "text": "Try Strata.sg.",
             "annotations": [{"type": "url_citation", "url": "https://strata.sg.example.com/"}]}]}]})
        self.assertTrue(result["mentioned"])
        self.assertFalse(result["cited"])

    def test_citation_without_name(self):
        result = score("Claude", {"stop_reason": "end_turn", "content": [
            {"type": "web_search_tool_result", "content": [{"type": "web_search_result"}]},
            {"type": "text", "text": "A commercial project", "citations": [
                {"type": "web_search_result_location", "url": "https://www.strata.sg/projects"}]}]})
        self.assertTrue(result["cited"])
        self.assertFalse(result["mentioned"])

    def test_incomplete_is_not_zero(self):
        with self.assertRaises(ValueError):
            score("Claude", {"stop_reason": "pause_turn", "content": []})
        with self.assertRaises(ValueError):
            score("OpenAI", {"status": "completed", "output": []})

    def test_noindex(self):
        self.assertTrue(Page('<meta name="robots" content="noindex,follow">').blocked)
        self.assertFalse(Page('<meta name="description" content="noindex">').blocked)
