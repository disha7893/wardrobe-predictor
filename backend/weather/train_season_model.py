import pandas as pd
df=pd.read_csv("thermal_clean.csv")
print(df.head())
print(df["season"].value_counts())

# from sklearn.tree import DecisionTreeClassifier
# from sklearn.model_selection import train_test_split
# import joblib