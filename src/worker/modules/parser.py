import cianparser


def parse_cian_apartments(params):

    # parser = cianparser.CianParser(location=params["location"])
    parser = cianparser.CianParser(location="Санкт-Петербург")

    if len(params["rooms"]) == 1:
        rooms = params["rooms"][0]
    else:
        rooms = tuple(params["rooms"])

    data = parser.get_flats(
        # deal_type=params["deal_type"],
        deal_type="rent_long",
        rooms=rooms,
        additional_settings={
            "start_page": 1,
            "end_page": 1,
            "is_by_homeowner": params["is_by_homeowner"],
            "min_price": params["min_price"],
            "max_price": params["max_price"],
            "min_balconies": params["min_balconies"],
            "have_loggia": params["have_loggia"],
            "min_house_year": params["min_house_year"],
            "max_house_year": params["max_house_year"],
            "min_floor": params["min_floor"],
            "max_floor": params["max_floor"],
            "min_total_floor": params["min_total_floor"],
            "max_total_floor": params["max_total_floor"],
            "house_material_type": params["house_material_type"],
            # "metro": params["metro"],
            "metro": "Петербургский",
            "metro_station": params["metro_station"],
            "metro_foot_minute": params["metro_foot_minute"],
        },
    )

    return data

