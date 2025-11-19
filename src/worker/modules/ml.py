import pandas as pd
from catboost import CatBoostRegressor
from sklearn.model_selection import train_test_split

cat_features = ["author_type", "underground", "district", "street"]


def train_model(data):

    df = pd.DataFrame(data)
    df = df[
        [
            "price_per_month",
            "rooms_count",
            "total_meters",
            "floor",
            "floors_count",
            "commissions",
            "author_type",
            "underground",
            "district",
            "street",
        ]
    ]
    df = df.dropna()

    X = df.drop("price_per_month", axis=1)
    y = df["price_per_month"]

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )

    model = CatBoostRegressor(
        depth=8, learning_rate=0.1, iterations=500, loss_function="RMSE", verbose=False
    )

    model.fit(X_train, y_train, cat_features=cat_features, eval_set=(X_test, y_test))

    return model


def get_results(model, data):

    for flat in data:
        result = evaluate_apartment(model, flat)
        flat["predicted_price"] = result["predicted_price"]
        flat["verdict"] = result["verdict"]

    return data


from catboost import Pool

FEATURES = [
    "price_per_month",
    "rooms_count",
    "total_meters",
    "floor",
    "floors_count",
    "commissions",
    "author_type",
    "underground",
    "district",
    "street",
]


def prepare_flat(flat):
    clean = {}
    for f in FEATURES:
        clean[f] = flat.get(f, None)
    return clean


def evaluate_apartment(model, flat_dict):
    flat_dict = prepare_flat(flat_dict)
    real_price = flat_dict["price_per_month"]

    X = pd.DataFrame([flat_dict])

    pool = Pool(X, cat_features=cat_features)

    predicted = model.predict(pool)[0]

    benefit = (predicted - real_price) / predicted

    if benefit >= 0.10:
        verdict = "Очень выгодно"
    elif benefit >= 0.03:
        verdict = "Выгодно"
    elif benefit >= -0.03:
        verdict = "Норм"
    else:
        verdict = "Невыгодно"

    return {
        "real_price": real_price,
        "predicted_price": round(predicted),
        "benefit_score": round(benefit, 4),
        "verdict": verdict,
    }
