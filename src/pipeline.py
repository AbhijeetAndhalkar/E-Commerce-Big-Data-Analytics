import pandas as pd

class RetailPipeline:
    def __init__(self, file_path):
        self.file_path = file_path

    def run_etl(self):
        # BRONZE: Load
        df = pd.read_csv(self.file_path, encoding='ISO-8859-1')
        
        # SILVER: Clean
        df = df.dropna(subset=['CustomerID'])
        df = df[~df['InvoiceNo'].astype(str).str.startswith('C')]
        df['InvoiceDate'] = pd.to_datetime(df['InvoiceDate'])
        df = df[(df['Quantity'] > 0) & (df['UnitPrice'] > 0)]
        df['TotalSales'] = df['Quantity'] * df['UnitPrice']
        
        return df

    def get_gold_stats(self, df):
        # GOLD: Aggregations
        top_markets = df.groupby('Country')['TotalSales'].sum().sort_values(ascending=False).head(10)
        return top_markets
