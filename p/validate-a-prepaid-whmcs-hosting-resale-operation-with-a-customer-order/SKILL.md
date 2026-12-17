---
name: validate-a-prepaid-whmcs-hosting-resale-operation-with-a-customer-order
description: "Use this skill to connect a hosting provider and reseller through WHMCS, fund the reseller account and publish hosting plans at resale prices. Test a customer purchase and verify the wholesale deduction, invoice handling, service activation and cPanel access."
---

# Validate a prepaid WHMCS hosting resale operation with a customer order

## Purpose

Enable a hosting provider’s customers to resell its hosting plans. [Source 1, 00:00] Deliver an imported catalog with saved resale prices [Source 1, 14:00] and a test purchase showing the provider-price deduction from reseller credit [Source 1, 17:30], successful reseller-side cPanel login [Source 1, 18:00] and an active customer service with a cPanel login option. [Source 1, 18:30]

## When to use

- Use this method when a provider wants other businesses to sell its hosting plans. [Source 1, 19:30] The module’s automation covers only cPanel hosting and reseller hosting. [Source 1, 09:30]
- Purchase the Product Reseller module from Zombi Marketplace. [Source 1, 00:00]
- The demonstration uses two domains, one for the provider and one for the reseller. [Source 1, 00:30] The provider needs WHMCS on its hosting domain [Source 1, 01:00] and the reseller needs WHMCS installed on its own domain. [Source 1, 11:30]
- Have access to provider WHMCS settings and WHM server configuration [Source 1, 01:30], the provider’s file manager [Source 1, 02:30], the reseller’s client area [Source 1, 08:00], reseller cPanel [Source 1, 10:00] and the reseller’s WHMCS administration panel. [Source 1, 16:00]

## Intake questions

1. What are the provider’s and reseller’s domains, and which WHMCS administration panels, file managers, client areas and cPanel accounts can you access?
2. Which hosting packages, billing cycles and provider prices should be available, and what individual resale prices or bulk percentage or fixed adjustment should apply?
3. Which registered customer should become a reseller, which group and API permissions should they have, and which IP should be whitelisted if required?
4. What are the minimum and maximum deposits, current reseller balance and amount to add, and has the administrator already made the first deposit?
5. What hostname, server name, server group name, private nameservers, storefront currency, test plan, domain and payment configuration should be used?

## Branching plan based on answers

- If assigning products to the default reseller group, edit that group. A new group can also be created. [Source 1, 06:00]
- If the reseller should whitelist an IP, enable the group option. Whitelisting is recommended but optional. [Source 1, 06:30] Enter the IP in the reseller record. [Source 1, 07:30]
- If this is the first deposit, the administrator must supply it. For later deposits, the reseller can add balance through the Product Reseller Area. [Source 1, 08:00]
- If pricing plans individually, enter the resale prices during import. [Source 1, 14:00] If adjusting all products together, enter a percentage or fixed amount, select Apply All and import again to synchronize the prices. [Source 1, 20:30]
- If the fresh installation displays dollars because rupees have not been enabled [Source 1, 14:30], switch to INR for the demonstrated rupee-denominated purchase. [Source 1, 15:00]
- If checkout uses bank transfer without an automatic payment gateway, expect both the invoice and order to remain pending. [Source 1, 15:30] Accept the pending order through the administration panel. [Source 1, 16:00] In the demonstrated purchase, provisioning was already underway when the service required manual activation. [Source 1, 17:00] The invoice also required marking as paid. [Source 1, 17:30]

## Step-by-step actions

1. Install WHMCS on the main provider’s hosting domain. [Source 1, 01:00] Under General Settings → Credit, enable Add Funds, enter the minimum and maximum deposit amounts and save. Add WHM as a server. [Source 1, 01:30] WHM enables cPanel activation. Create the provider’s products and assign their chosen prices and billing cycles. The demonstration uses two products, Basic and Gold, with monthly, quarterly, semi-annually and annually priced cycles. [Source 1, 02:00] Add the hosting packages. [Source 1, 02:30]
2. Open the provider’s WHMCS `modules` directory in File Manager. Zip the Product Reseller folder supplied under `modules/addons`. [Source 1, 02:30] Upload and extract the archive in the provider’s `modules/addons` directory. [Source 1, 03:00] Compress the folder supplied under `servers`, then upload and extract it in the provider’s corresponding `modules/servers` directory. [Source 1, 03:30] Find Addons in System Settings and activate WHMCS Product Reseller. [Source 1, 04:00] Grant Administrator, Sales and Support access. [Source 1, 04:30] Leave Refresh database on deactivate unchecked and save. [Source 1, 05:00]
3. Open the module through Addons. In Settings, enable Allow client to self-enable reseller area and save. [Source 1, 05:30] Edit the default reseller group or create a group and select WHMCS as its pricing method. [Source 1, 06:00] Keep Use WHMCS Pricing enabled, configure optional IP whitelisting, assign the API functions available in the reseller’s WHMCS and select eligible products. [Source 1, 06:30] Save the selection. Under Reseller, enable the chosen registered customer and obtain the displayed API key. [Source 1, 07:00] Add the whitelist IP if required. [Source 1, 07:30]
4. Open Manage Credit for the reseller. [Source 1, 07:30] Log into the reseller’s client area and inspect the balance under Product Reseller Area. The administrator must make the first deposit. The reseller can add subsequent deposits from this area. [Source 1, 08:00] For administrator funding, select Add Credit and enter the amount. Customer purchases consume this balance. [Source 1, 08:30] Open Pricing to inspect the provider’s plan prices. The demonstrated Basic price is 20 rupees. [Source 1, 09:00]
5. Keep the reseller client area open and enter the reseller’s cPanel. [Source 1, 10:00] Locate the reseller’s WHMCS installation and upload the hooks file into `includes/hooks`. [Source 1, 10:30] Download the server file from the reseller client area, upload that same file into `modules/servers` and extract it. [Source 1, 11:00]
6. In the reseller’s WHMCS, open System Settings → Servers and enter the hostname. [Source 1, 12:00] Select the reseller module in place of cPanel, put the API key in the password field and run Test Connection. Confirm success, name the server and configure its private nameservers. [Source 1, 12:30] Save the server. Select it for a server group, click Add, name the group and save. [Source 1, 13:00]
7. Open System Settings → Products → Import to retrieve the provider’s plans automatically. [Source 1, 13:30] Review the provider prices, enter individual resale prices or use the percentage option across products, then import. Confirm success and edit a product to inspect its saved price. [Source 1, 14:00] For bulk repricing, enter the chosen percentage or fixed amount, click Apply All and import again to synchronize the catalog. [Source 1, 20:30]
8. Inspect the reseller storefront currency before testing. The demonstrated fresh installation displayed dollars because rupees had not been enabled. [Source 1, 14:30] For that purchase, switch to INR, select Basic, enter the domain and submit the hosting order. [Source 1, 15:00] With bank transfer and no automatic gateway, the invoice and order remain pending. [Source 1, 15:30] Confirm Pending in the client area, open Pending Orders in the administration panel and inspect the starting reseller balance, ₹ 100 in the demonstration. [Source 1, 16:00] Accept the order. [Source 1, 16:30] In the demonstrated purchase, while provisioning is underway, select the client, open Products and Services, change Pending to Active and save. [Source 1, 17:00] Verify the provider-price deduction, ₹ 20 in the demonstration, and mark the invoice paid. [Source 1, 17:30] Log into the customer’s cPanel through the reseller administration interface. [Source 1, 18:00] Refresh the customer area and inspect the service status, credentials and cPanel login option. [Source 1, 18:30]

## Checks / done criteria

- Leave Refresh database on deactivate unchecked. Enabling it and subsequently deactivating the module deletes its database table [Source 1, 04:30] and customer API data. [Source 1, 05:00]
- Confirm that Test Connection succeeds [Source 1, 12:30] and that editing an imported product reveals its saved resale price. [Source 1, 14:00] Bulk price adjustments require another import to synchronize. [Source 1, 20:30]
- Check the balance before accepting the order. The demonstrated starting credit was ₹ 100. [Source 1, 16:00] Confirm that the deduction equals the provider’s original price, ₹ 20 in the demonstrated purchase. [Source 1, 17:30]
- For the demonstrated bank-transfer purchase, confirm the pending invoice and order [Source 1, 15:30], save the service as Active while provisioning is underway [Source 1, 17:00] and mark the invoice paid. [Source 1, 17:30]
- Confirm successful reseller-side login to the customer’s cPanel. [Source 1, 18:00] Refresh the customer area and verify Active status, a displayed username, IP address and password, and the customer’s cPanel login option. [Source 1, 18:30]

## Sources

1. [Product Reseller Module for WHMCS – Resell Web Hosting Products Easily | Free Hosting Business](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=0s)
   - [00:00](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=0s) — Customers can resell hosting products through the Product Reseller module, which must be purchased from Zombi Marketplace.
   - [00:30](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=30s) — The demonstration assigns separate domains to the main hosting provider and reseller.
   - [01:00](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=60s) — Install WHMCS on the main provider’s hosting domain first.
   - [01:30](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=90s) — Enable Add Funds under credit settings, specify minimum and maximum deposits, save and add WHM as a server.
   - [02:00](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=120s) — WHM enables cPanel activation. The example uses two products, Basic and Gold, priced monthly, quarterly, semi-annually and annually, with product and pricing choices left to the provider.
   - [02:30](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=150s) — Add packages, locate the provider’s WHMCS modules directory and zip the supplied Product Reseller add-on folder.
   - [03:00](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=180s) — Upload and extract the add-on archive in the addons directory.
   - [03:30](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=210s) — Compress the supplied server module folder, then upload and extract it in the corresponding provider WHMCS directory.
   - [04:00](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=240s) — Find Addons in the provider’s System Settings and activate WHMCS Product Reseller.
   - [04:30](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=270s) — Grant Administrator, Sales and Support access. Refresh database on deactivate causes module table deletion upon deactivation.
   - [05:00](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=300s) — Deactivation with database refresh enabled removes customer API data. Leave the option unchecked and save.
   - [05:30](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=330s) — Open the add-on settings, enable client self-enrollment in the reseller area and save.
   - [06:00](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=360s) — Edit the existing default group or create a group and select WHMCS as the pricing method.
   - [06:30](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=390s) — Keep WHMCS pricing enabled, optionally require IP whitelisting, assign reseller API permissions and select available products. Whitelisting is recommended but unnecessary for operation.
   - [07:00](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=420s) — Save the product selection and enable a registered customer as a reseller to display the API key.
   - [07:30](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=450s) — The reseller record permits IP whitelisting and administrator funding through Manage Credit.
   - [08:00](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=480s) — The Product Reseller Area displays the balance and allows subsequent reseller deposits. Only the administrator can make the first deposit.
   - [08:30](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=510s) — Use Add Credit to supply the selected amount. Customer purchases deduct funds from reseller credit.
   - [09:00](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=540s) — Pricing displays the provider’s plan charges, including 20 rupees for the demonstrated Basic plan.
   - [09:30](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=570s) — The module limits automated hosting sales to cPanel and reseller hosting.
   - [10:00](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=600s) — Keep the reseller client area available and begin reseller-side configuration in cPanel.
   - [10:30](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=630s) — Upload the hooks file under includes/hooks in the reseller’s WHMCS installation.
   - [11:00](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=660s) — Download the server file through the reseller client area and upload and extract that file under modules/servers.
   - [11:30](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=690s) — The reseller has WHMCS installed on its own domain.
   - [12:00](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=720s) — Find Servers in the reseller’s WHMCS System Settings, enter the hostname and replace the cPanel module selection.
   - [12:30](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=750s) — Select the reseller module, enter the API key as the password, test the connection, name the server and configure private nameservers.
   - [13:00](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=780s) — Save the server, select and add it to a server group, then name and save the group.
   - [13:30](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=810s) — The Products import option automatically retrieves the main provider’s plans.
   - [14:00](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=840s) — Review provider pricing, set individual resale prices or apply percentage pricing, import and verify the saved price by editing a product.
   - [14:30](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=870s) — The fresh reseller installation displayed dollars because rupees had not been enabled.
   - [15:00](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=900s) — The demonstration changes the currency to INR, selects Basic, supplies a domain and submits a hosting order.
   - [15:30](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=930s) — Bank transfer without an automatic payment gateway leaves the invoice and order pending.
   - [16:00](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=960s) — The client area shows Pending. The administrator opens Pending Orders and checks the ₹ 100 starting balance before acceptance.
   - [16:30](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=990s) — The administrator accepts the test order after explaining the provider-price deduction.
   - [17:00](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=1020s) — While provisioning is already in progress, the administrator opens the client’s Products and Services, changes Pending to Active and saves.
   - [17:30](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=1050s) — The provider’s ₹ 20 charge was deducted from reseller credit. The invoice also needs to be marked paid.
   - [18:00](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=1080s) — The demonstration confirms a successful reseller-side login to the customer’s cPanel.
   - [18:30](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=1110s) — Refreshing the customer area shows Active status, username, IP address, password and a customer cPanel login option.
   - [19:30](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=1170s) — Providers can use the module to let other hosting businesses sell their plans.
   - [20:30](https://www.youtube.com/watch?v=sDoFDIP-xkk&t=1230s) — Bulk repricing accepts a percentage or fixed amount through Apply All and requires another import to synchronize the updated prices.

Curated from Zomb Tech's public work. Not affiliated with or endorsed by Zomb Tech.
