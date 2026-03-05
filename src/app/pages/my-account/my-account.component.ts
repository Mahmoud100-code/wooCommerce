import { Component, OnInit } from '@angular/core';
import { OrderService } from '../../services/order.service';
import { Order } from '../../models/order.model';

@Component({
  selector: 'app-my-account',
  templateUrl: './my-account.component.html',
  styleUrls: ['./my-account.component.scss']
})
export class MyAccountComponent implements OnInit {
  orders: Order[] = [];
  activeTab = 'orders';
  isLoggedIn = true;

  tabs = [
    { id: 'orders',    label: 'My Orders' },
    { id: 'addresses', label: 'Addresses' },
    { id: 'account',   label: 'Account Details' }
  ];

  constructor(private orderService: OrderService) {}
  ngOnInit(): void { this.orders = this.orderService.getOrders(); }
  setTab(tab: string): void { this.activeTab = tab; }

  getStatusClass(status: string): string {
    const map: Record<string, string> = { processing: 'status-processing', shipped: 'status-shipped', delivered: 'status-delivered', cancelled: 'status-cancelled' };
    return map[status] ?? 'status-pending';
  }
}
