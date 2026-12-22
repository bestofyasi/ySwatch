# Brief: ferry checkout

**Product.** Skerry Line, a small ferry company running between Port Annet and the island of Inish Varra.

**User.** Someone on a phone, standing in the queue on the quay, wind and glare, one hand free. The boat leaves in 38 minutes and boarding closes 15 minutes before that.

**Job.** Pay for the tickets and know they are on that boat.

**Content.** All of this is sample data. Use it as given.

- Sailing: Port Annet to Inish Varra, today, 14:20, arrives 15:35. Boarding closes 14:05. Current time 13:42.
- Return: Thursday 17:50, arrives 19:05.
- Passengers: 2 adults, 1 child (aged 4 to 15), 1 bicycle.
- Prices: adult return £18.40 each, child return £9.20, bicycle £4.00, port fee £1.50. Total £51.50.
- Contact needed: a mobile number, because tickets and delay notices go by text.
- Payment: Apple Pay, Google Pay or card.
- Terms: change for free up to 1 hour before sailing. No refunds after boarding closes. Full refund if the ferry company cancels.
- Notice: moderate swell today. Sailings are running.

**States.** Default, `?state=error` (card declined, places still held until 13:52), `?state=done` (paid, ticket reference SKR-4471-V, which staff read or scan at the ramp).

**Constraints.** Phone first. It must still be sound at 1440 px, for people booking at home. No brand exists beyond the name. No photographs available.
