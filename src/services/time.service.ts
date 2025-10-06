export class TimeService {
  private formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  });

  public formatToUSD(amount?: number): string {
    if (!amount) return '$0.00';
    return this.formatter.format(amount);
  }
}
