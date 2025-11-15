import { loadItems, loadCustomers } from '@/lib/localStore';
import { formatCurrency } from './formatCurrency';

export function generateBotResponse(question: string): string {
  const lowerQ = question.toLowerCase().trim();
  const items = loadItems();
  const customers = loadCustomers();

  const isSearchingForCustomer = lowerQ.includes('customer') ||
    lowerQ.includes('do you have') ||
    lowerQ.includes('is there') ||
    lowerQ.includes('have we');

  const searchTerm = lowerQ
    .replace(/^(do you have|is there|have we|customer named|customer|show me|find|look for|search for)\s+/gi, '')
    .replace(/[?!.,]/g, '')
    .trim();

  if (isSearchingForCustomer && searchTerm) {
    const customerSearchTerm = searchTerm;
    const matchedCustomer = customers.find(c => {
      const nameParts = c.name.toLowerCase().split(' ');
      return nameParts.some(part => part.includes(customerSearchTerm)) ||
        customerSearchTerm.split(' ').some(term => c.name.toLowerCase().includes(term));
    });

    if (matchedCustomer) {
      return `Yes, we have customer "${matchedCustomer.name}". Email: ${matchedCustomer.email}, Phone: ${matchedCustomer.phone}, Address: ${matchedCustomer.address}.`;
    } else {
      return `No, we don't have a customer named "${searchTerm}" in our database. We have ${customers.length} customers registered.`;
    }
  }

  const matchedItem = items.find(item =>
    item.name.toLowerCase().includes(searchTerm.replace(/[?!.]/g, '')) ||
    searchTerm.replace(/[?!.]/g, '').includes(item.name.toLowerCase())
  );

  if (matchedItem) {
    return `Found "${matchedItem.name}"! It's located in ${matchedItem.room}, Floor ${matchedItem.floor}, Shelf ${matchedItem.shelf}. Current value: ${formatCurrency(matchedItem.currentValue)}.`;
  }

  const customerSearchTerm = lowerQ.replace(/[?!.,]/g, '').trim();
  const matchedCustomer = customers.find(c => {
    const nameParts = c.name.toLowerCase().split(' ');
    return nameParts.some(part => part.includes(customerSearchTerm)) ||
      customerSearchTerm.split(' ').some(term => c.name.toLowerCase().includes(term));
  });

  if (matchedCustomer) {
    if (lowerQ.includes('address') || lowerQ.includes('where')) {
      return `${matchedCustomer.name}'s address is: ${matchedCustomer.address}`;
    }
    if (lowerQ.includes('email') || lowerQ.includes('phone') || lowerQ.includes('contact')) {
      return `${matchedCustomer.name}'s contact: Email: ${matchedCustomer.email}, Phone: ${matchedCustomer.phone}`;
    }
    return `Found customer "${matchedCustomer.name}". Email: ${matchedCustomer.email}, Phone: ${matchedCustomer.phone}, Address: ${matchedCustomer.address}.`;
  }

  if (lowerQ.includes('how many') || lowerQ.includes('total')) {
    return `You have ${items.length} items in inventory and ${customers.length} customers in the system.`;
  }

  if (lowerQ.includes('value') || lowerQ.includes('worth')) {
    const totalValue = items.reduce((sum, item) => sum + item.currentValue, 0);
    return `Your total inventory value is ${formatCurrency(totalValue)} across ${items.length} items.`;
  }

  if (lowerQ.includes('list') || lowerQ.includes('show')) {
    if (items.length === 0) return 'No items in inventory yet.';
    const itemList = items.slice(0, 3).map(i => i.name).join(', ');
    return `You have items like: ${itemList}${items.length > 3 ? '...' : ''}`;
  }

  return `I'm here to help! You can ask me about item locations (e.g., "Where is MacBook?"), customer info (e.g., "Do you have a customer named John?"), or inventory totals.`;
}

export default generateBotResponse;
