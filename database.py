import pandas as pd

class Logger:
    def __init__(self):
        self.data = []

    def log(self, name, entry, exit_time, movements):
        self.data.append([name, entry, exit_time, movements])

    def save(self):
        df = pd.DataFrame(self.data, columns=["Name","Entry","Exit","Movements"])
        df.to_csv("logs.csv", index=False)