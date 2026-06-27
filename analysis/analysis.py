import json
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
DATA_PATH = ROOT / 'data' / 'titanic.csv'
OUTPUT_PATH = ROOT / 'analysis' / 'results.json'
DATA_URL = 'https://raw.githubusercontent.com/datasciencedojo/datasets/master/titanic.csv'


def load_dataset() -> pd.DataFrame:
    if not DATA_PATH.exists():
        DATA_PATH.parent.mkdir(parents=True, exist_ok=True)
        print('Downloading Titanic dataset...')
        df = pd.read_csv(DATA_URL)
        df.to_csv(DATA_PATH, index=False)
    else:
        df = pd.read_csv(DATA_PATH)
    return df


def main() -> None:
    df = load_dataset()

    total_records = int(len(df))
    survival_rate = round((df['Survived'].mean() * 100), 2)
    average_age = round(df['Age'].mean(), 2)

    class_distribution = {
        'First': int((df['Pclass'] == 1).sum()),
        'Second': int((df['Pclass'] == 2).sum()),
        'Third': int((df['Pclass'] == 3).sum()),
    }

    results = {
        'total_records': total_records,
        'survival_rate': survival_rate,
        'average_age': average_age,
        'class_distribution': class_distribution,
    }

    OUTPUT_PATH.write_text(json.dumps(results, indent=2), encoding='utf-8')
    print(f'Analysis completed. Results saved to {OUTPUT_PATH}')


if __name__ == '__main__':
    main()
