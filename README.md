## Services

* FE
* Order/Checkout
* Cart/Basket (+ Redis) (remove)
* Catalog (A/B)
* Payment
* Shipping
* Notification (add)

FE -> Order: POST /checkout
Order -> Cart (+ Redis): GET /
Cart -> Catalog: GET /products
Order -> Payment: POST /payment
Order -> Shipping: POST /shipping
Order -> Notification: POST /notification
