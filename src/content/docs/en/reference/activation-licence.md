---
title: Activating a license
description: Enter a key, manage your devices and understand license states.
sidebar:
  order: 7
---

Purchasing does not create an account: you receive a **license key by email**. The key activates on three devices.

## Activating

Three paths lead to activation:

1. paste the key into the “I have a license” field on the License page;
2. click the “Activate my license” button in the email received;
3. open a `hrvexplorer://activate?key=…` link.

Activation registers the device and downloads a signed certificate, verified locally. The key and the certificate are stored securely on the machine.

## Managing my devices

The “My license” screen shows the status, the purchase email if any, the key hint and the list of devices with their platform and last activity.

- **Remove** a device frees a slot; it can be reactivated later.
- **Ban** a device permanently refuses any reactivation.
- **Refresh** reloads the list and revalidates the license.
- **Resend my key** sends it again to the purchase address.
- **Remove the license from this device** erases local data and switches back to discovery mode; the license remains active elsewhere.

## Verification and offline

The license is revalidated at launch, when returning to the foreground and at most once every 24 hours. If the network is unavailable, the local license remains valid and the application keeps working offline.

## Possible states

| State | Consequence |
| --- | --- |
| Active | Full license on this device |
| Revoked or refunded | Local certificate erased, return to discovery |
| Device removed | Explicit message, return to discovery |
| Device banned | Reactivation permanently refused |
| Invalid key | Key erased, error message |

:::caution
Do not share your key: each activation consumes one of the three slots. Use “Remove” to free a device you no longer want to use.
:::
