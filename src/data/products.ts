import { Product } from "../types";

export const CATEGORIES_DATA = [
  {
    "id": "GRP_NEW_PRODUCT",
    "name": "Baru!",
    "count": 7
  },
  {
    "id": "Menu0002",
    "name": "Coffee",
    "count": 27
  },
  {
    "id": "Menu0003",
    "name": "Non Coffee",
    "count": 28
  },
  {
    "id": "APPFRAPPESERIES",
    "name": "Kenangan Frappe",
    "count": 5
  },
  {
    "id": "TOAST",
    "name": "Kenangan Toast",
    "count": 3
  },
  {
    "id": "Group0005",
    "name": "Food",
    "count": 30
  }
];

export const PRODUCTS_DATA: Product[] = [
  {
    "id": "coffee-bluebericano",
    "slug_id": "coffee-bluebericano",
    "product_id": "12680",
    "product_code": "8135202000",
    "name": "Bluebericano",
    "description": "Americano segar dengan bulir blueberry manis asam khas Kopi Kenangan",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/30f5c438-6a70-4db5-aaf0-16ee8427fce2?",
    "price_display": "Rp19.000",
    "price": 19000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": true,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 7000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "coffee-strawbericano",
    "slug_id": "coffee-strawbericano",
    "product_id": "12681",
    "product_code": "4724909000",
    "name": "Strawbericano",
    "description": "Americano segar dengan bulir strawberry manis asam khas Kopi Kenangan",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/aa68b0d7-c9c1-4e87-b031-2430f04b12dd?",
    "price_display": "Rp19.000",
    "price": 19000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": true,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 7000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "coffee-creamy-cheesecake-latte",
    "slug_id": "coffee-creamy-cheesecake-latte",
    "product_id": "12681",
    "product_code": "8135202001",
    "name": "Creamy Cheesecake Latte",
    "description": "Espresso khas Kopi Kenangan dipadukan susu segar dan krim cheesecake lembut (Khusus Rest Area)",
    "image": "/products/creamy-cheesecake-latte.png",
    "price_display": "Rp22.000",
    "price": 22000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": true,
    "rest_area_only": true,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "coffee-taro-cloud-latte",
    "slug_id": "coffee-taro-cloud-latte",
    "product_id": "12382",
    "product_code": "7245645000",
    "name": "Taro Cloud Latte",
    "description": "Perpaduan espresso lembut dengan susu taro creamy dan cloud foam lembut",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/73af63fc-8f5c-48c0-aece-da0307e77af8?",
    "price_display": "Rp22.000",
    "price": 22000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "coffee-og-aren-speculoos-latte",
    "slug_id": "coffee-og-aren-speculoos-latte",
    "product_id": "11410",
    "product_code": "2111467000",
    "name": "OG Aren Speculoos Latte",
    "description": "Kopi susu gula aren asli dengan sensasi biskuit karamel speculoos renyah",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/10c984f9-994b-4d97-8e29-164354598e22?",
    "price_display": "Rp21.000",
    "price": 21000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "coffee-dua-shot-og-aren",
    "slug_id": "coffee-dua-shot-og-aren",
    "product_id": "11411",
    "product_code": "8954182000",
    "name": "Dua Shot OG Aren",
    "description": "Kopi susu gula aren dengan ekstra double shot espresso dan remahan speculoos",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/7c81b141-162c-4d41-8285-674283926e56?",
    "price_display": "Rp25.000",
    "price": 25000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "coffee-mocha-caramel",
    "slug_id": "coffee-mocha-caramel",
    "product_id": "11248",
    "product_code": "6556288001",
    "name": "Mocha Caramel",
    "description": "Perpaduan espresso, cokelat premium, susu segar, dan saus karamel manis",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/2c86e33d-72e9-432f-abdd-e2019b4fda7a?",
    "price_display": "Rp26.000",
    "price": 26000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "coffee-pistachio-aren-latte",
    "slug_id": "coffee-pistachio-aren-latte",
    "product_id": "10603",
    "product_code": "1913244000",
    "name": "Pistachio Aren Latte",
    "description": "Perpaduan creamy pistachio dengan espresso dan gula aren asli Indonesia",
    "image": "https://cdn.kopikenangan.com/public/392219eb-08e1-daf9-69d6-a12a8242e5be",
    "price_display": "Rp20.000",
    "price": 20000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "coffee-cafe-malt-latte",
    "slug_id": "coffee-cafe-malt-latte",
    "product_id": "9880",
    "product_code": "9764593000",
    "name": "Cafe Malt Latte",
    "description": "Kopi susu lembut dengan cita rasa malt cokelat yang kaya dan creamy",
    "image": "https://cdn.kopikenangan.com/public/4c582a52-fbc8-2d9e-0007-f6a1c0b5fed6",
    "price_display": "Rp24.000",
    "price": 24000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "coffee-kopi-kenangan-mantan",
    "slug_id": "coffee-kopi-kenangan-mantan",
    "product_id": "9645",
    "product_code": "7833007000",
    "name": "Kopi Kenangan Mantan",
    "description": "Kopi susu dengan gula aren asli Indonesia",
    "image": "https://cdn.kopikenangan.com/public/da484154-47b1-a756-54a4-8b3490fb0eae",
    "price_display": "Rp19.000",
    "price": 19000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "coffee-caramel-latte",
    "slug_id": "coffee-caramel-latte",
    "product_id": "9818",
    "product_code": "1771127000",
    "name": "Caramel Latte",
    "description": "Espresso pilihan dipadukan dengan susu segar dan sirup karamel lembut",
    "image": "https://cdn.kopikenangan.com/public/630c892e-17a7-0d8c-301f-9e2d33bf1de8",
    "price_display": "Rp27.000",
    "price": 27000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "coffee-dua-shot-iced-shaken",
    "slug_id": "coffee-dua-shot-iced-shaken",
    "product_id": "9821",
    "product_code": "5700547000",
    "name": "Dua Shot Iced Shaken",
    "description": "Double shot espresso dikocok dingin dengan susu segar yang creamy",
    "image": "https://cdn.kopikenangan.com/public/82e14825-c028-65d6-0c70-c352639bcf23",
    "price_display": "Rp29.000",
    "price": 29000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "coffee-caramel-macchiato",
    "slug_id": "coffee-caramel-macchiato",
    "product_id": "9820",
    "product_code": "7958284000",
    "name": "Caramel Macchiato",
    "description": "Susu segar dengan sirup vanilla, espresso shot, dan drizzle saus karamel",
    "image": "https://cdn.kopikenangan.com/public/821509a2-815f-3349-896c-9d15f787ab37",
    "price_display": "Rp29.000",
    "price": 29000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "coffee-hazelnut-latte",
    "slug_id": "coffee-hazelnut-latte",
    "product_id": "9822",
    "product_code": "3759680000",
    "name": "Hazelnut Latte",
    "description": "Perpaduan espresso, susu segar, dan aroma kacang hazelnut yang harum",
    "image": "https://cdn.kopikenangan.com/public/5ac8e750-455e-dcf6-a4e4-5fb398bb25bb",
    "price_display": "Rp27.000",
    "price": 27000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "coffee-kopi-susu-black-aren",
    "slug_id": "coffee-kopi-susu-black-aren",
    "product_id": "9823",
    "product_code": "3394640000",
    "name": "Kopi Susu Black Aren",
    "description": "Kopi susu dengan gula aren hitam pekat yang legit dan bold",
    "image": "https://cdn.kopikenangan.com/public/2ba99b9b-7912-397a-9fea-a21d4073a197",
    "price_display": "Rp22.000",
    "price": 22000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "coffee-matcha-espresso",
    "slug_id": "coffee-matcha-espresso",
    "product_id": "9827",
    "product_code": "7494662000",
    "name": "Matcha Espresso",
    "description": "Perpaduan unik matcha Jepang pilihan, susu segar, dan shot espresso",
    "image": "https://cdn.kopikenangan.com/public/20738f57-23ed-ea72-85f3-cdd8bc468352",
    "price_display": "Rp27.000",
    "price": 27000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "coffee-mocha-latte",
    "slug_id": "coffee-mocha-latte",
    "product_id": "9829",
    "product_code": "1384426000",
    "name": "Mocha Latte",
    "description": "Perpaduan espresso khas Kopi Kenangan dengan Dutch chocolate dan susu segar",
    "image": "https://cdn.kopikenangan.com/public/92fe7698-7b99-9b4b-39db-8b01557fecb3",
    "price_display": "Rp29.000",
    "price": 29000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "coffee-vanilla-latte",
    "slug_id": "coffee-vanilla-latte",
    "product_id": "9830",
    "product_code": "9903149000",
    "name": "Vanilla Latte",
    "description": "Espresso lembut dipadukan dengan susu segar dan sirup vanilla manis harum",
    "image": "https://cdn.kopikenangan.com/public/6831574a-3d7f-d543-9a0c-bd68e7dcb54a",
    "price_display": "Rp27.000",
    "price": 27000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "coffee-avocado-coffee",
    "slug_id": "coffee-avocado-coffee",
    "product_id": "9831",
    "product_code": "2895061000",
    "name": "Avocado Coffee",
    "description": "Minuman alpukat creamy dipadukan dengan shot espresso yang nikmat",
    "image": "https://cdn.kopikenangan.com/public/24081765-c705-34a8-eccb-ebccf7f7ae5a",
    "price_display": "Rp29.000",
    "price": 29000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "coffee-spanish-latte",
    "slug_id": "coffee-spanish-latte",
    "product_id": "9851",
    "product_code": "9602810000",
    "name": "Spanish Latte",
    "description": "Espresso dengan perpaduan susu segar dan susu kental manis yang lembut",
    "image": "https://cdn.kopikenangan.com/public/e3aa23b8-278d-54a0-0769-0de6e82b4d60",
    "price_display": "Rp20.000",
    "price": 20000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "coffee-creamy-aren-latte",
    "slug_id": "coffee-creamy-aren-latte",
    "product_id": "9849",
    "product_code": "9840203000",
    "name": "Creamy Aren Latte",
    "description": "Kopi susu gula aren dengan tekstur ekstra creamy dan lembut",
    "image": "https://cdn.kopikenangan.com/public/34ac251c-14e6-44b7-d2b9-b4c63f6e2136",
    "price_display": "Rp23.000",
    "price": 23000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "coffee-butterscotch-aren-latte",
    "slug_id": "coffee-butterscotch-aren-latte",
    "product_id": "9852",
    "product_code": "6100292000",
    "name": "Butterscotch Aren Latte",
    "description": "Kopi susu gula aren dengan aroma butterscotch manis gurih",
    "image": "https://cdn.kopikenangan.com/public/a1cb7272-f6e2-bb69-950d-59bc87515fd2",
    "price_display": "Rp21.000",
    "price": 21000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "coffee-butterscotch-sea-salt-latte",
    "slug_id": "coffee-butterscotch-sea-salt-latte",
    "product_id": "9853",
    "product_code": "6960127000",
    "name": "Butterscotch Sea Salt Latte",
    "description": "Latte butterscotch lembut dengan topping sea salt cream gurih manis",
    "image": "https://cdn.kopikenangan.com/public/e72f731f-d24e-7fed-372b-86eb398a0d22",
    "price_display": "Rp26.000",
    "price": 26000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "coffee-americano",
    "slug_id": "coffee-americano",
    "product_id": "10014",
    "product_code": "4021465000",
    "name": "Americano",
    "description": "Kopi hitam dari espresso pilihan dan air mineral",
    "image": "https://cdn.kopikenangan.com/public/36155ddd-784d-a7d9-4d02-13d596417078",
    "price_display": "Rp17.000",
    "price": 17000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 7000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "coffee-cappuccino",
    "slug_id": "coffee-cappuccino",
    "product_id": "10017",
    "product_code": "8188474000",
    "name": "Cappuccino",
    "description": "Espresso dengan susu steamed dan lapisan foam tebal lembut",
    "image": "https://cdn.kopikenangan.com/public/8a0d42d0-4801-ca84-48e9-7b434b22aee4",
    "price_display": "Rp23.000",
    "price": 23000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "coffee-latte",
    "slug_id": "coffee-latte",
    "product_id": "10018",
    "product_code": "2653593000",
    "name": "Latte",
    "description": "Espresso klasik dipadukan dengan susu segar yang lembut",
    "image": "https://cdn.kopikenangan.com/public/7b33aac1-3e8a-f15d-bb58-158692adf173",
    "price_display": "Rp23.000",
    "price": 23000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "coffee-oatside-latte",
    "slug_id": "coffee-oatside-latte",
    "product_id": "9883",
    "product_code": "3147103000",
    "name": "Oatside Latte",
    "description": "Espresso pilihan dipadukan dengan susu gandum Oatside yang gurih dan creamy",
    "image": "https://cdn.kopikenangan.com/public/4890326b-b307-b2f8-a6f1-1a6ae4b15804",
    "price_display": "Rp26.000",
    "price": 26000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "coffee-oatside-kopi-kenangan-mantan",
    "slug_id": "coffee-oatside-kopi-kenangan-mantan",
    "product_id": "9882",
    "product_code": "1458627000",
    "name": "Oatside Kopi Kenangan Mantan",
    "description": "Kopi Kenangan Mantan gula aren dengan susu gandum Oatside",
    "image": "https://cdn.kopikenangan.com/public/c651acb8-3df7-7b75-45e2-f207926d863a",
    "price_display": "Rp23.000",
    "price": 23000,
    "category_id": "Menu0002",
    "category_name": "Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-chamomile-tea",
    "slug_id": "non-coffee-chamomile-tea",
    "product_id": "12679",
    "product_code": "7405743000",
    "name": "Chamomile Tea",
    "description": "Teh bunga chamomile hangat yang menenangkan dan harum alami",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/120fb0d0-27f4-49a8-aa07-da07a6b48afc?",
    "price_display": "Rp17.000",
    "price": 17000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          },
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 7000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-earl-grey-tea",
    "slug_id": "non-coffee-earl-grey-tea",
    "product_id": "12677",
    "product_code": "6849707000",
    "name": "Earl Grey Tea",
    "description": "Teh hitam premium dengan aroma bergamot klasik yang menyegarkan",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/20f8d22d-ad8b-4597-9553-e2bd5b3ca63e?",
    "price_display": "Rp17.000",
    "price": 17000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          },
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 7000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-jasmine-green-tea",
    "slug_id": "non-coffee-jasmine-green-tea",
    "product_id": "12678",
    "product_code": "7070882000",
    "name": "Jasmine Green Tea",
    "description": "Teh hijau pilihan dengan aroma bunga melati yang lembut dan segar",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/65e29b27-4639-4623-aa95-bd27929ecbe1?",
    "price_display": "Rp17.000",
    "price": 17000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          },
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 7000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-english-breakfast-tea",
    "slug_id": "non-coffee-english-breakfast-tea",
    "product_id": "12676",
    "product_code": "4107918000",
    "name": "English Breakfast Tea",
    "description": "Teh hitam klasik bercita rasa mantap dan hangat menenangkan",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/ea783fdf-b6b6-4722-bc32-4b1c5c7ea28a?",
    "price_display": "Rp17.000",
    "price": 17000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          },
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 7000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-taro-cloud-matcha",
    "slug_id": "non-coffee-taro-cloud-matcha",
    "product_id": "12383",
    "product_code": "1269751000",
    "name": "Taro Cloud Matcha",
    "description": "Perpaduan matcha pilihan dengan taro creamy dan lapisan cloud foam lembut",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/ace3b7e3-7320-4adb-b9cb-61752ff91dea?",
    "price_display": "Rp22.000",
    "price": 22000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-taro-milk",
    "slug_id": "non-coffee-taro-milk",
    "product_id": "12381",
    "product_code": "9590924000",
    "name": "Taro Milk",
    "description": "Susu segar berpadu dengan rasa taro manis lembut dan creamy",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/d388cac3-16df-4519-9e80-f8ef633048b9?",
    "price_display": "Rp19.000",
    "price": 19000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-taro-cloud-milk-tea",
    "slug_id": "non-coffee-taro-cloud-milk-tea",
    "product_id": "12380",
    "product_code": "8056833000",
    "name": "Taro Cloud Milk Tea",
    "description": "Milk tea harum dengan sentuhan taro lembut dan topping cloud foam",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/72c9b4d3-a487-457d-8e94-060d3aee9b1e?",
    "price_display": "Rp19.000",
    "price": 19000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-og-thai-tea",
    "slug_id": "non-coffee-og-thai-tea",
    "product_id": "11647",
    "product_code": "2055831000",
    "name": "OG Thai Tea",
    "description": "Teh Thailand autentik dengan susu creamy yang manis dan menyegarkan",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/4f6889ec-6103-4fa0-a447-b7b3ee2742c9?",
    "price_display": "Rp20.000",
    "price": 20000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-thai-tea-loaded",
    "slug_id": "non-coffee-thai-tea-loaded",
    "product_id": "11650",
    "product_code": "1379233002",
    "name": "Thai Tea Loaded",
    "description": "OG Thai Tea lengkap dengan topping grass jelly kenyal, cream lembut, dan crumble",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/6663aa38-c764-4ead-9db4-5a79634e9a77?",
    "price_display": "Rp29.000",
    "price": 29000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-og-aren-milky-speculoos",
    "slug_id": "non-coffee-og-aren-milky-speculoos",
    "product_id": "11413",
    "product_code": "6307883000",
    "name": "OG Aren Milky Speculoos",
    "description": "Susu segar gula aren tanpa kopi dengan taburan biskuit speculoos renyah",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/31e167f1-1598-481d-adb9-48669769854b?",
    "price_display": "Rp23.000",
    "price": 23000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-butterscotch-sea-salt-crumble",
    "slug_id": "non-coffee-butterscotch-sea-salt-crumble",
    "product_id": "10218",
    "product_code": "3714392000",
    "name": "Butterscotch Sea Salt Crumble",
    "description": "Minuman susu butterscotch dengan sea salt cream lembut dan taburan crumble",
    "image": "https://cdn.kopikenangan.com/public/032d2ddc-8df7-6d63-4101-1ccb50298085",
    "price_display": "Rp23.000",
    "price": 23000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-milk-oreo-crumble",
    "slug_id": "non-coffee-milk-oreo-crumble",
    "product_id": "10219",
    "product_code": "1169082000",
    "name": "Milk Oreo Crumble",
    "description": "Susu segar creamy dengan taburan remahan biskuit Oreo melimpah",
    "image": "https://cdn.kopikenangan.com/public/d27c63d0-4931-60fd-5eec-0963bdf095fc",
    "price_display": "Rp27.000",
    "price": 27000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-babyccino",
    "slug_id": "non-coffee-babyccino",
    "product_id": "9837",
    "product_code": "3351380000",
    "name": "Babyccino",
    "description": "Susu lembut hangat/dingin ramah anak dengan saus karamel manis (tanpa kopi)",
    "image": "https://cdn.kopikenangan.com/public/afd5cdf3-964b-a63a-6db2-fb8c08410c61",
    "price_display": "Rp20.000",
    "price": 20000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-fresh-lemonade",
    "slug_id": "non-coffee-fresh-lemonade",
    "product_id": "9843",
    "product_code": "7693496002",
    "name": "Fresh Lemonade",
    "description": "Minuman perasan lemon asli yang dingin, asam manis, dan ekstra segar",
    "image": "https://cdn.kopikenangan.com/public/a68ad5fc-839b-e7b4-c502-8535f7e76e55",
    "price_display": "Rp19.000",
    "price": 19000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 7000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-hazelnut-choco-milk-tea",
    "slug_id": "non-coffee-hazelnut-choco-milk-tea",
    "product_id": "9871",
    "product_code": "4298003000",
    "name": "Hazelnut Choco Milk Tea",
    "description": "Milk tea berpadu cokelat lembut dan aroma kacang hazelnut harum",
    "image": "https://cdn.kopikenangan.com/public/9766bcc9-55b8-aa14-2a02-6c94e24ddaf4",
    "price_display": "Rp23.000",
    "price": 23000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-avocado-caramel",
    "slug_id": "non-coffee-avocado-caramel",
    "product_id": "9835",
    "product_code": "8689856000",
    "name": "Avocado Caramel",
    "description": "Minuman alpukat lembut dengan susu segar dan saus karamel manis",
    "image": "https://cdn.kopikenangan.com/public/b5179af7-1dd7-aa4e-09f6-e1a1c8295602",
    "price_display": "Rp29.000",
    "price": 29000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-avocado-milk",
    "slug_id": "non-coffee-avocado-milk",
    "product_id": "9836",
    "product_code": "9536776000",
    "name": "Avocado Milk",
    "description": "Perpaduan alpukat lembut dengan susu segar yang manis dan creamy",
    "image": "https://cdn.kopikenangan.com/public/9f2e7aa5-3c8a-24cf-5944-84a5cc8d4cc8",
    "price_display": "Rp25.000",
    "price": 25000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-caramel-dutch-choco",
    "slug_id": "non-coffee-caramel-dutch-choco",
    "product_id": "9838",
    "product_code": "1515179000",
    "name": "Caramel Dutch Choco",
    "description": "Cokelat Belanda pekat berpadu susu segar dan saus karamel lembut",
    "image": "https://cdn.kopikenangan.com/public/c241a3f5-7e20-25be-a067-76170345d684",
    "price_display": "Rp29.000",
    "price": 29000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-dutch-chocolate",
    "slug_id": "non-coffee-dutch-chocolate",
    "product_id": "9839",
    "product_code": "3931425000",
    "name": "Dutch Chocolate",
    "description": "Minuman cokelat Belanda premium yang kaya rasa dan creamy",
    "image": "https://cdn.kopikenangan.com/public/e7dfc639-f112-28b7-4cff-8e1cda6f82b5",
    "price_display": "Rp27.000",
    "price": 27000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-hazelnut-dutch-choco",
    "slug_id": "non-coffee-hazelnut-dutch-choco",
    "product_id": "9841",
    "product_code": "8593772000",
    "name": "Hazelnut Dutch Choco",
    "description": "Cokelat Belanda pekat dengan susu segar dan sentuhan hazelnut harum",
    "image": "https://cdn.kopikenangan.com/public/d1e575af-ee5a-bbf7-0e41-915c0e5f93d6",
    "price_display": "Rp29.000",
    "price": 29000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-lemon-black-tea",
    "slug_id": "non-coffee-lemon-black-tea",
    "product_id": "9842",
    "product_code": "8734620000",
    "name": "Lemon Black Tea",
    "description": "Teh hitam segar dipadukan dengan perasan lemon asli",
    "image": "https://cdn.kopikenangan.com/public/3be29e5b-7a9d-8cb5-1d97-9667d92378f9",
    "price_display": "Rp18.000",
    "price": 18000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 7000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-kenangan-milk-tea",
    "slug_id": "non-coffee-kenangan-milk-tea",
    "product_id": "9844",
    "product_code": "1608769000",
    "name": "Kenangan Milk Tea",
    "description": "Teh hitam pilihan dipadukan dengan susu creamy khas Kopi Kenangan",
    "image": "https://cdn.kopikenangan.com/public/5a15d4ef-582c-1391-5e58-e523d6b87398",
    "price_display": "Rp22.000",
    "price": 22000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-milo-dinosaurus",
    "slug_id": "non-coffee-milo-dinosaurus",
    "product_id": "9846",
    "product_code": "5008474000",
    "name": "Milo Dinosaurus",
    "description": "Susu cokelat malt dingin dengan taburan bubuk Milo melimpah di atasnya",
    "image": "https://cdn.kopikenangan.com/public/658f1737-546d-133b-ac36-aea2f524920c",
    "price_display": "Rp24.000",
    "price": 24000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-oreo-shake",
    "slug_id": "non-coffee-oreo-shake",
    "product_id": "9854",
    "product_code": "3806931000",
    "name": "Oreo Shake",
    "description": "Minuman susu kocok dingin lembut dengan potongan biskuit Oreo renyah",
    "image": "https://cdn.kopikenangan.com/public/8c0d86d6-3c45-8c5e-4679-ae4f6d935583",
    "price_display": "Rp27.000",
    "price": 27000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-raspberry-hibiscus",
    "slug_id": "non-coffee-raspberry-hibiscus",
    "product_id": "9855",
    "product_code": "4740155000",
    "name": "Raspberry Hibiscus",
    "description": "Minuman teh bunga hibiscus dan buah raspberry yang segar manis asam",
    "image": "https://cdn.kopikenangan.com/public/615287c4-c7a7-272c-c38e-df0c89886391",
    "price_display": "Rp21.000",
    "price": 21000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 7000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-susu-grass-jelly",
    "slug_id": "non-coffee-susu-grass-jelly",
    "product_id": "9857",
    "product_code": "8621085000",
    "name": "Susu Grass Jelly",
    "description": "Susu segar gula aren dengan potongan cincau hitam (grass jelly) kenyal",
    "image": "https://cdn.kopikenangan.com/public/9717e724-83d5-7c5f-55b9-efbb1b2a7864",
    "price_display": "Rp25.000",
    "price": 25000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-matcha-latte",
    "slug_id": "non-coffee-matcha-latte",
    "product_id": "9861",
    "product_code": "8101210000",
    "name": "Matcha Latte",
    "description": "Perpaduan susu segar dengan high quality matcha powder",
    "image": "https://cdn.kopikenangan.com/public/97f5cfe8-ad68-1598-9430-1b5f732deedc",
    "price_display": "Rp26.000",
    "price": 26000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "non-coffee-oatside-matcha-latte",
    "slug_id": "non-coffee-oatside-matcha-latte",
    "product_id": "9864",
    "product_code": "2763964000",
    "name": "Oatside Matcha Latte",
    "description": "Matcha Jepang lembut berpadu dengan susu gandum Oatside yang gurih",
    "image": "https://cdn.kopikenangan.com/public/d048cf0f-ed3f-8b76-26b0-75f651fe5dc7",
    "price_display": "Rp26.000",
    "price": 26000,
    "category_id": "Menu0003",
    "category_name": "Non Coffee",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          },
          {
            "value": "hot",
            "label": "Hot",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Ice",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "frappe-strawberry-cheesecake-frappe",
    "slug_id": "frappe-strawberry-cheesecake-frappe",
    "product_id": "12682",
    "product_code": "8135202002",
    "name": "Strawberry Cheesecake Frappe",
    "description": "Ice blended cheesecake creamy dengan saus stroberi manis segar (Khusus Rest Area)",
    "image": "/products/strawberry-cheesecake-frappe.png",
    "price_display": "Rp26.000",
    "price": 26000,
    "category_id": "APPFRAPPESERIES",
    "category_name": "Kenangan Frappe",
    "is_promo": true,
    "rest_area_only": true,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "whipped_cream",
        "label": "WHIPPED CREAM",
        "choices": [
          {
            "value": "whipped_cream_vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 0
          },
          {
            "value": "no_whipped_cream",
            "label": "No Whipped Cream",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "frappe-blueberry-cheesecake-frappe",
    "slug_id": "frappe-blueberry-cheesecake-frappe",
    "product_id": "12683",
    "product_code": "8135202003",
    "name": "Blueberry Cheesecake Frappe",
    "description": "Ice blended cheesecake lembut dengan selai blueberry segar khas Kopi Kenangan (Khusus Rest Area)",
    "image": "/products/blueberry-cheesecake-frappe.png",
    "price_display": "Rp26.000",
    "price": 26000,
    "category_id": "APPFRAPPESERIES",
    "category_name": "Kenangan Frappe",
    "is_promo": true,
    "rest_area_only": true,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "whipped_cream",
        "label": "WHIPPED CREAM",
        "choices": [
          {
            "value": "whipped_cream_vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 0
          },
          {
            "value": "no_whipped_cream",
            "label": "No Whipped Cream",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "frappe-butterscotch-kenangan-frappe",
    "slug_id": "frappe-butterscotch-kenangan-frappe",
    "product_id": "10019",
    "product_code": "4187986000",
    "name": "Butterscotch Kenangan Frappe",
    "description": "Ice blended butterscotch creamy dengan whipped cream lembut dan drizzle saus",
    "image": "https://cdn.kopikenangan.com/public/36ac278e-5212-00b3-ce73-e347a88b0372",
    "price_display": "Rp31.000",
    "price": 31000,
    "category_id": "APPFRAPPESERIES",
    "category_name": "Kenangan Frappe",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "whipped_cream",
        "label": "WHIPPED CREAM",
        "choices": [
          {
            "value": "whipped_cream_vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 0
          },
          {
            "value": "no_whipped_cream",
            "label": "No Whipped Cream",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "frappe-matcha-kenangan-frappe",
    "slug_id": "frappe-matcha-kenangan-frappe",
    "product_id": "10020",
    "product_code": "8272775000",
    "name": "Matcha Kenangan Frappe",
    "description": "Ice blended matcha Jepang creamy dengan topping whipped cream lembut",
    "image": "https://cdn.kopikenangan.com/public/f3c9aacf-fbae-370a-082d-9e719e4909e7",
    "price_display": "Rp33.000",
    "price": 33000,
    "category_id": "APPFRAPPESERIES",
    "category_name": "Kenangan Frappe",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "whipped_cream",
        "label": "WHIPPED CREAM",
        "choices": [
          {
            "value": "whipped_cream_vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 0
          },
          {
            "value": "no_whipped_cream",
            "label": "No Whipped Cream",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "frappe-kopi-kenangan-mantan-frappe",
    "slug_id": "frappe-kopi-kenangan-mantan-frappe",
    "product_id": "10015",
    "product_code": "9318104000",
    "name": "Kopi Kenangan Mantan Frappe",
    "description": "Ice blended kopi susu gula aren dengan whipped cream lembut dan saus gula aren",
    "image": "https://cdn.kopikenangan.com/public/18899b9c-b242-468f-1839-c096e27b0225",
    "price_display": "Rp28.000",
    "price": 28000,
    "category_id": "APPFRAPPESERIES",
    "category_name": "Kenangan Frappe",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "beans",
        "label": "BEANS",
        "choices": [
          {
            "value": "kenangan_blend",
            "label": "Kenangan Blend",
            "price": 0
          },
          {
            "value": "juwara_beans",
            "label": "Juwara Beans",
            "price": 4000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "whipped_cream",
        "label": "WHIPPED CREAM",
        "choices": [
          {
            "value": "whipped_cream_vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 0
          },
          {
            "value": "no_whipped_cream",
            "label": "No Whipped Cream",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "frappe-vanilla-kenangan-frappe",
    "slug_id": "frappe-vanilla-kenangan-frappe",
    "product_id": "10016",
    "product_code": "5865175000",
    "name": "Vanilla Kenangan Frappe",
    "description": "Ice blended vanilla susu creamy dengan topping whipped cream lembut",
    "image": "https://cdn.kopikenangan.com/public/839fa121-427c-110e-6550-479d604d1f2d",
    "price_display": "Rp26.000",
    "price": 26000,
    "category_id": "APPFRAPPESERIES",
    "category_name": "Kenangan Frappe",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "whipped_cream",
        "label": "WHIPPED CREAM",
        "choices": [
          {
            "value": "whipped_cream_vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 0
          },
          {
            "value": "no_whipped_cream",
            "label": "No Whipped Cream",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "frappe-dutch-choco-kenangan-frappe",
    "slug_id": "frappe-dutch-choco-kenangan-frappe",
    "product_id": "9892",
    "product_code": "7054742000",
    "name": "Dutch Choco Kenangan Frappe",
    "description": "Ice blended Dutch chocolate pekat dengan topping whipped cream lembut",
    "image": "https://cdn.kopikenangan.com/public/0bf0ec79-18a9-414f-4b7e-e50b940495bf",
    "price_display": "Rp30.000",
    "price": 30000,
    "category_id": "APPFRAPPESERIES",
    "category_name": "Kenangan Frappe",
    "is_promo": false,
    "modal_url": "",
    "options": [
      {
        "key": "temperature",
        "label": "TEMPERATURE",
        "choices": [
          {
            "value": "ice",
            "label": "Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "size",
        "label": "SIZE",
        "choices": [
          {
            "value": "regular",
            "label": "Regular",
            "price": 0
          },
          {
            "value": "large",
            "label": "Large",
            "price": 8000
          }
        ]
      },
      {
        "key": "milk",
        "label": "MILK OPTION",
        "choices": [
          {
            "value": "milk",
            "label": "Milk",
            "price": 0
          },
          {
            "value": "oatside",
            "label": "Oatside",
            "price": 3000
          }
        ]
      },
      {
        "key": "sugar_level",
        "label": "SUGAR LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Sugar",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Sugar",
            "price": 0
          },
          {
            "value": "no",
            "label": "No Sugar",
            "price": 0
          }
        ]
      },
      {
        "key": "ice_level",
        "label": "ICE LEVEL",
        "choices": [
          {
            "value": "normal",
            "label": "Normal Ice",
            "price": 0
          },
          {
            "value": "less",
            "label": "Less Ice",
            "price": 0
          }
        ]
      },
      {
        "key": "whipped_cream",
        "label": "WHIPPED CREAM",
        "choices": [
          {
            "value": "whipped_cream_vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 0
          },
          {
            "value": "no_whipped_cream",
            "label": "No Whipped Cream",
            "price": 0
          }
        ]
      }
    ],
    "addons": [
      {
        "key": "2904",
        "code": "2904",
        "label": "Syrup",
        "name": "Syrup",
        "group": "Syrup",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4079",
            "name": "Vanilla Syrup",
            "label": "Vanilla Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741000",
            "icon": "https://cdn.kopikenangan.com/public/9cd1e244-71b6-cda9-7b55-ad29237aaef3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4080",
            "name": "Hazelnut Syrup",
            "label": "Hazelnut Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741001",
            "icon": "https://cdn.kopikenangan.com/public/e1e67078-e333-f6a1-5c16-f04e52594d7f",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4081",
            "name": "Caramel Syrup",
            "label": "Caramel Syrup",
            "price": 6000,
            "delta": 6000,
            "sku": "579741002",
            "icon": "https://cdn.kopikenangan.com/public/e1901c8d-edd6-ba82-10ef-a7f35a3f5d54",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4083",
            "name": "Choco Sauce",
            "label": "Choco Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741004",
            "icon": "https://cdn.kopikenangan.com/public/5387f50b-b088-9798-c686-90fbfc99865a",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4084",
            "name": "Butterscotch Sauce",
            "label": "Butterscotch Sauce",
            "price": 6000,
            "delta": 6000,
            "sku": "579741005",
            "icon": "https://cdn.kopikenangan.com/public/ff8c3dc9-7fd5-0478-fdcc-69cdc9605766",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      },
      {
        "key": "2905",
        "code": "2905",
        "label": "Topping",
        "name": "Topping",
        "group": "Topping",
        "type": "multi",
        "only_one": false,
        "mandatory": false,
        "required": false,
        "single": false,
        "choices": [
          {
            "value": "4099",
            "name": "Espresso Shot Kenangan Blend",
            "label": "Espresso Shot Kenangan Blend",
            "price": 6000,
            "delta": 6000,
            "sku": "223930000",
            "icon": "https://cdn.kopikenangan.com/public/2dc93124-65e4-8981-dac3-f5eece9aa493",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4100",
            "name": "Espresso Shot Juwara Beans",
            "label": "Espresso Shot Juwara Beans",
            "price": 6000,
            "delta": 6000,
            "sku": "223930001",
            "icon": "https://cdn.kopikenangan.com/public/cdccaaf5-d451-29a2-c2ea-e32278f1e94c",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4102",
            "name": "Grass Jelly",
            "label": "Grass Jelly",
            "price": 6000,
            "delta": 6000,
            "sku": "223930003",
            "icon": "https://cdn.kopikenangan.com/public/b9f6fe17-c85d-31f9-83b0-3055df1dd154",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4103",
            "name": "Oreo",
            "label": "Oreo",
            "price": 6000,
            "delta": 6000,
            "sku": "223930004",
            "icon": "https://cdn.kopikenangan.com/public/0970165f-80dc-fa27-9e7a-5505b473e5f4",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4104",
            "name": "Whipped Cream Chocolate",
            "label": "Whipped Cream Chocolate",
            "price": 6000,
            "delta": 6000,
            "sku": "223930005",
            "icon": "https://cdn.kopikenangan.com/public/47df3da7-bc88-6dbe-80af-6fff1e0667b0",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4105",
            "name": "Whipped Cream Vanilla",
            "label": "Whipped Cream Vanilla",
            "price": 6000,
            "delta": 6000,
            "sku": "223930006",
            "icon": "https://cdn.kopikenangan.com/public/ecc6be1e-28bb-6149-d899-468176f6a044",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4106",
            "name": "Caramel Crumble",
            "label": "Caramel Crumble",
            "price": 6000,
            "delta": 6000,
            "sku": "223930007",
            "icon": "https://cdn.kopikenangan.com/public/5b92ca12-3d21-c2fd-bbf5-b1f584f14da3",
            "default": false,
            "available": true,
            "api_sold_out": false
          },
          {
            "value": "4107",
            "name": "Gula Aren",
            "label": "Gula Aren",
            "price": 6000,
            "delta": 6000,
            "sku": "223930008",
            "icon": "https://cdn.kopikenangan.com/public/f72288eb-ea81-fdf4-e268-e45cb0aa9110",
            "default": false,
            "available": true,
            "api_sold_out": false
          }
        ]
      }
    ]
  },
  {
    "id": "toast-bambang-choco-cheese-toast",
    "slug_id": "toast-bambang-choco-cheese-toast",
    "product_id": "5915",
    "product_code": "1736117000",
    "name": "Bambang Choco Cheese Toast",
    "description": "Roti toast tebal dengan isi krim coklat, keju slice & topping susu kental manis",
    "image": "https://cdn.kopikenangan.com/public/bccc5e24-0e25-1a67-1361-5b22783c1833",
    "price_display": "Rp18.000",
    "price": 18000,
    "category_id": "TOAST",
    "category_name": "Kenangan Toast",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "toast-adam-ayam-toast",
    "slug_id": "toast-adam-ayam-toast",
    "product_id": "5918",
    "product_code": "8355692000",
    "name": "Adam Ayam Toast",
    "description": "Roti panggang tebal gurih dengan isian daging ayam cincang berbumbu spesial",
    "image": "https://cdn.kopikenangan.com/public/79146711-94ca-c5cf-8b18-11205acac4b7",
    "price_display": "Rp20.000",
    "price": 20000,
    "category_id": "TOAST",
    "category_name": "Kenangan Toast",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "toast-wahyu-sapi-toast",
    "slug_id": "toast-wahyu-sapi-toast",
    "product_id": "5917",
    "product_code": "9341610000",
    "name": "Wahyu Sapi Toast",
    "description": "Roti panggang tebal gurih dengan isian daging sapi gurih dan saus keju spesial",
    "image": "https://cdn.kopikenangan.com/public/9844851e-1ef8-dc73-309f-24bad50dffab",
    "price_display": "Rp20.000",
    "price": 20000,
    "category_id": "TOAST",
    "category_name": "Kenangan Toast",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-strawberry-cheesycake",
    "slug_id": "food-strawberry-cheesycake",
    "product_id": "12722",
    "product_code": "3256211000",
    "name": "Strawberry Cheesycake",
    "description": "Cheesecake lembut berlapis selai strawberry manis segar dengan dasar biskuit renyah",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/ee831509-e2af-4840-95c9-c283d0e199b4?",
    "price_display": "Rp20.000",
    "price": 20000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": true,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-cookies-n-cream-cheesycake",
    "slug_id": "food-cookies-n-cream-cheesycake",
    "product_id": "12723",
    "product_code": "2201038000",
    "name": "Cookies n’ Cream Cheesycake",
    "description": "Cheesecake creamy dengan lapisan cokelat ganache dan taburan biskuit cookies hitam",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/69d989df-2f31-4b3d-840b-3b9cc575fbd0?",
    "price_display": "Rp20.000",
    "price": 20000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": true,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-cheese-cream-long-bread",
    "slug_id": "food-cheese-cream-long-bread",
    "product_id": "12724",
    "product_code": "1835384000",
    "name": "Cheese Cream Long Bread",
    "description": "Roti panjang lembut berisi krim keju gurih manis dan taburan keju melimpah",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/c74f21fc-3f9f-457a-bade-04434d25c9ca?",
    "price_display": "Rp15.000",
    "price": 15000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": true,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-vanilla-cream-long-bread",
    "slug_id": "food-vanilla-cream-long-bread",
    "product_id": "12725",
    "product_code": "8649475000",
    "name": "Vanilla Cream Long Bread",
    "description": "Roti panjang lembut dengan isian krim vanilla manis yang lumer di mulut",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/898ed23b-5f73-4724-a399-6a3821d93c7b?",
    "price_display": "Rp14.000",
    "price": 14000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": true,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-choco-cream-long-bread",
    "slug_id": "food-choco-cream-long-bread",
    "product_id": "12726",
    "product_code": "1084813000",
    "name": "Choco Cream Long Bread",
    "description": "Roti panjang lembut berisi krim cokelat lumer dan taburan cokelat di atasnya",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/0fe39052-8478-4fd3-b405-02e03657d9d0?",
    "price_display": "Rp15.000",
    "price": 15000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": true,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-classic-peanut-butter-panini",
    "slug_id": "food-classic-peanut-butter-panini",
    "product_id": "12435",
    "product_code": "5957219000",
    "name": "Classic Peanut Butter Panini",
    "description": "Roti panini panggang hangat dengan olesan selai kacang klasik yang gurih manis",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/897b3ee2-0ee9-4a10-84b7-6ad64ccc3fcb?",
    "price_display": "Rp18.000",
    "price": 18000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-choco-peanut-butter-panini",
    "slug_id": "food-choco-peanut-butter-panini",
    "product_id": "12436",
    "product_code": "5952206000",
    "name": "Choco Peanut Butter Panini",
    "description": "Roti panini panggang hangat berisi perpaduan selai kacang gurih dan cokelat lumer",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/ebb8c338-239c-4fa8-ab74-0ce949897828?",
    "price_display": "Rp20.000",
    "price": 20000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-strawberry-peanut-butter-panini",
    "slug_id": "food-strawberry-peanut-butter-panini",
    "product_id": "12437",
    "product_code": "1272466000",
    "name": "Strawberry Peanut Butter Panini",
    "description": "Roti panini panggang hangat dengan selai kacang gurih dan selai strawberry segar",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/1818734e-23b9-4404-99b1-2667d706981b?",
    "price_display": "Rp20.000",
    "price": 20000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-beef-cheese-jalapeno-bagel",
    "slug_id": "food-beef-cheese-jalapeno-bagel",
    "product_id": "12372",
    "product_code": "3373629000",
    "name": "Beef & Cheese Jalapeño Bagel",
    "description": "Bagel panggang kenyal berisi smoked beef, keju leleh, dan irisan jalapeño gurih",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/f5239e58-8fa7-4eac-84d9-3c66b8cd059e?",
    "price_display": "Rp21.000",
    "price": 21000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-triple-cheese-bagel",
    "slug_id": "food-triple-cheese-bagel",
    "product_id": "12371",
    "product_code": "5641200000",
    "name": "Triple Cheese Bagel",
    "description": "Bagel panggang hangat dengan perpaduan tiga jenis keju gurih yang melimpah",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/186b5436-c2a5-4b4e-bef4-319943616c12?",
    "price_display": "Rp19.000",
    "price": 19000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-double-choco-bagel",
    "slug_id": "food-double-choco-bagel",
    "product_id": "12370",
    "product_code": "6493381000",
    "name": "Double Choco Bagel",
    "description": "Bagel lembut cokelat dengan isian choco chips lumer yang manis legit",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/63681082-b5b6-4943-b58b-96c6b8c64734?",
    "price_display": "Rp19.000",
    "price": 19000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-butter-croissant",
    "slug_id": "food-butter-croissant",
    "product_id": "3049",
    "product_code": "8644378000",
    "name": "Butter Croissant",
    "description": "Pastry croissant Prancis berlapis renyah dengan aroma mentega premium",
    "image": "https://cdn.kopikenangan.com/public/c45258b8-74b3-fb41-090d-b9f3a58cc343",
    "price_display": "Rp16.000",
    "price": 16000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-chocolate-croissant",
    "slug_id": "food-chocolate-croissant",
    "product_id": "3050",
    "product_code": "0413320000",
    "name": "Chocolate Croissant",
    "description": "Pastry croissant renyah berlapis mentega dengan isian cokelat batang lumer",
    "image": "https://cdn.kopikenangan.com/public/c1f26135-eacc-4eca-0444-8356c507e0db",
    "price_display": "Rp20.000",
    "price": 20000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-chocolate-donut",
    "slug_id": "food-chocolate-donut",
    "product_id": "9010",
    "product_code": "9271252000",
    "name": "Chocolate Donut",
    "description": "Donat empuk lembut dengan lapisan glasir cokelat manis di atasnya",
    "image": "https://cdn.kopikenangan.com/public/6eb95cd8-4dc2-2f07-c77b-78a5789f1c89",
    "price_display": "Rp14.000",
    "price": 14000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-sugar-donut",
    "slug_id": "food-sugar-donut",
    "product_id": "9008",
    "product_code": "2743263000",
    "name": "Sugar Donut",
    "description": "Donat klasik empuk dengan taburan gula halus manis lembut",
    "image": "https://cdn.kopikenangan.com/public/8ee8824b-5f64-470c-57aa-d6b81a7ba9f1",
    "price_display": "Rp11.000",
    "price": 11000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-bananachoco-soft-baked-cookie",
    "slug_id": "food-bananachoco-soft-baked-cookie",
    "product_id": "12059",
    "product_code": "5043322000",
    "name": "Bananachoco Soft Baked Cookie",
    "description": "Soft baked cookie lembut dengan perpaduan rasa pisang harum dan potongan cokelat",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/05eb553f-d71c-4fef-aa17-d21c58d62ff1?",
    "price_display": "Rp19.000",
    "price": 19000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-sweet-honey-soft-baked-cookie",
    "slug_id": "food-sweet-honey-soft-baked-cookie",
    "product_id": "12058",
    "product_code": "9785533000",
    "name": "Sweet Honey Soft Baked Cookie",
    "description": "Soft baked cookie panggang lembut dengan manis alami madu pilihan",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/690b5282-8bfe-4066-b34e-8091c54e7914?",
    "price_display": "Rp18.000",
    "price": 18000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-oatmeal-raisin-soft-baked-cookie",
    "slug_id": "food-oatmeal-raisin-soft-baked-cookie",
    "product_id": "12060",
    "product_code": "9536550000",
    "name": "Oatmeal Raisin Soft Baked Cookie",
    "description": "Soft baked cookie gandum oatmeal lembut dengan taburan kismis manis",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/bf2761e1-0e2f-4e6d-9fd6-3c573c1648c9?",
    "price_display": "Rp19.000",
    "price": 19000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-vanilla-choux-puff",
    "slug_id": "food-vanilla-choux-puff",
    "product_id": "11205",
    "product_code": "8303484000",
    "name": "Vanilla Choux Puff",
    "description": "Kue sus renyah lembut dengan isian krim vanilla dingin yang manis lumer",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/856c89ab-af73-4fd8-a990-58013c896c6c?",
    "price_display": "Rp13.000",
    "price": 13000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-strawberry-choux-puff",
    "slug_id": "food-strawberry-choux-puff",
    "product_id": "11207",
    "product_code": "3236278000",
    "name": "Strawberry Choux Puff",
    "description": "Kue sus lembut dengan isian krim strawberry manis segar",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/573912ec-701c-4e99-802e-affd7eef6e9b?",
    "price_display": "Rp13.000",
    "price": 13000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-chocolate-choux-puff",
    "slug_id": "food-chocolate-choux-puff",
    "product_id": "11206",
    "product_code": "1177693000",
    "name": "Chocolate Choux Puff",
    "description": "Kue sus lembut dengan isian krim cokelat pekat yang lumer",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/207e4c8e-2d59-4bdd-8c15-a5c4176dce1a?",
    "price_display": "Rp13.000",
    "price": 13000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-salt-bread-original",
    "slug_id": "food-salt-bread-original",
    "product_id": "11003",
    "product_code": "9370104000",
    "name": "Salt Bread Original",
    "description": "Roti ala Korea garing di luar dan lembut mentega di dalam dengan sentuhan sea salt",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/13fe0b4c-b159-4b60-91ae-b3a6f6552746?",
    "price_display": "Rp12.000",
    "price": 12000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-sandwich-smoked-beef-and-cheese",
    "slug_id": "food-sandwich-smoked-beef-and-cheese",
    "product_id": "10587",
    "product_code": "1581055000",
    "name": "Sandwich Smoked Beef and Cheese",
    "description": "Sandwich roti lembut berisi smoked beef gurih dan lembaran keju leleh",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/133d50a5-fb4b-4777-94c7-00b8f9c76089?",
    "price_display": "Rp22.000",
    "price": 22000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-salt-bread-choco-butter",
    "slug_id": "food-salt-bread-choco-butter",
    "product_id": "11827",
    "product_code": "1397942000",
    "name": "Salt Bread Choco Butter",
    "description": "Salt bread gurih mentega dengan isian cokelat butter manis lumer",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/091b6b3e-dd10-45fc-9d49-a905dc713228?",
    "price_display": "Rp12.000",
    "price": 12000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-roti-coklat-klasik",
    "slug_id": "food-roti-coklat-klasik",
    "product_id": "3469",
    "product_code": "2918119000",
    "name": "Roti Coklat Klasik",
    "description": "Roti manis lembut klasik dengan isian krim cokelat melimpah",
    "image": "https://cdn.kopikenangan.com/public/b10ffd87-6f6e-fb75-8a37-2b1e993bdc8a",
    "price_display": "Rp9.000",
    "price": 9000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-roti-susu-manis",
    "slug_id": "food-roti-susu-manis",
    "product_id": "3473",
    "product_code": "6271571000",
    "name": "Roti Susu Manis",
    "description": "Roti lembut empuk dengan isian krim susu manis favorit",
    "image": "https://cdn.kopikenangan.com/public/c84c79bb-893d-c83d-3562-c48b40c66aa8",
    "price_display": "Rp10.000",
    "price": 10000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-roti-keju-manis",
    "slug_id": "food-roti-keju-manis",
    "product_id": "3466",
    "product_code": "8442449000",
    "name": "Roti Keju Manis",
    "description": "Roti lembut empuk dengan isian krim dan parutan keju manis gurih",
    "image": "https://cdn.kopikenangan.com/public/682e9719-e692-1872-c174-d634a34ff67d",
    "price_display": "Rp13.000",
    "price": 13000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-roti-srikaya",
    "slug_id": "food-roti-srikaya",
    "product_id": "4299",
    "product_code": "4136526000",
    "name": "Roti Srikaya",
    "description": "Roti lembut klasik dengan isian selai srikaya harum dan manis legit",
    "image": "https://cdn.kopikenangan.com/public/a5bbc92a-9abe-d2f3-daf9-b00dca1ac336",
    "price_display": "Rp15.000",
    "price": 15000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-choco-chip-cookies",
    "slug_id": "food-choco-chip-cookies",
    "product_id": "5965",
    "product_code": "8663835000",
    "name": "Choco Chip Cookies",
    "description": "Kukis renyah dengan taburan choco chips cokelat melimpah",
    "image": "https://cdn.kopikenangan.com/public/4974032d-c48d-eac4-93a9-a5d47eaf5f60",
    "price_display": "Rp15.000",
    "price": 15000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  },
  {
    "id": "food-friend-chip-cookie",
    "slug_id": "food-friend-chip-cookie",
    "product_id": "1261",
    "product_code": "8273358000",
    "name": "Friend Chip Cookie",
    "description": "Soft cookie khas Kopi Kenangan dengan potongan dark chocolate chips premium",
    "image": "https://cdn.kopikenangan.com/ID/release/pub/kk-api-management/product/07eeda46-8523-4f3f-bd1f-676de1f74fbf?",
    "price_display": "Rp18.000",
    "price": 18000,
    "category_id": "Group0005",
    "category_name": "Food",
    "is_promo": false,
    "modal_url": "",
    "options": [],
    "addons": []
  }
];
