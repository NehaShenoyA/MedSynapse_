
import unittest
from MedSynapse import TodoList

class TestTodoList(unittest.TestCase):

    def test_add_task(self):
        todo = TodoList()
        todo.add("Buy milk")
        self.assertEqual(todo.tasks, ["Buy milk"])

if __name__ == "__main__":
    unittest.main()
