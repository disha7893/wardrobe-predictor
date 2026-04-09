# from pytrends.request import TrendReq
# import time

# def fetch_trends():
#     pytrends = TrendReq(hl='en-IN', tz=330)

#     keywords = [
#         "street style outfit",
#         "oversized hoodie outfit",
#         "summer kurti fashion",
#         "cargo pants outfit"
#     ]

#     try:
#         time.sleep(10)  # ⏳ IMPORTANT: wait before request

#         pytrends.build_payload(
#             kw_list=keywords,
#             timeframe="now 1-H",
#             geo="IN"
#         )

#         data = pytrends.interest_over_time()
#         return data.reset_index()

#     except Exception as e:
#         print("Google Trends blocked the request:", e)
#         return None
