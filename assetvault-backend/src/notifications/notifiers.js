/**
 * INTERFACE SEGREGATION PRINCIPLE (ISP)
 *
 * ISP says: don't force a class to depend on methods it doesn't use. Prefer
 * several small, focused contracts over one big "do everything" contract.
 *
 * Bad version (what we are AVOIDING):
 *
 *   class INotifier {
 *     sendEmail() {}
 *     sendSms() {}
 *     sendPush() {}
 *     postToSlack() {}
 *   }
 *   // A class that only sends email would be FORCED to implement sendSms,
 *   // sendPush, postToSlack with empty/throwing bodies. That is the smell.
 *
 * Good version (below): each notifier exposes ONE tiny method: send(message).
 * The AssetService depends only on "something with a send(message) method".
 * Nothing is forced to implement channels it doesn't support.
 */

export class EmailNotifier {
  constructor(toAddress) {
    this.toAddress = toAddress;
  }
  async send(message) {
    // A real app would call an email provider here.
    console.log(`[email -> ${this.toAddress}] ${message}`);
  }
}

export class WebhookNotifier {
  constructor(url) {
    this.url = url;
  }
  async send(message) {
    // A real app would POST to the webhook here.
    console.log(`[webhook -> ${this.url}] ${message}`);
  }
}

/** A no-op notifier for when you don't want notifications at all. */
export class NullNotifier {
  async send() {}
}
