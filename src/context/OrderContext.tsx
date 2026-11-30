import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Order, CartItem, Address } from "../types";

interface OrderContextType {
  orders: Order[];
  addresses: Address[];
  addOrder: (
    items: CartItem[],
    total: number,
    address: string,
    paymentMethod: string
  ) => Order;
  getOrder: (orderId: string) => Order | undefined;
  cancelOrder: (orderId: string) => void;
  addAddress: (address: Omit<Address, "id">) => void;
  removeAddress: (addressId: string) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(
  undefined
);

export function OrderProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedOrders = await AsyncStorage.getItem(
          "shoppe_orders"
        );

        const savedAddresses = await AsyncStorage.getItem(
          "shoppe_addresses"
        );

        if (savedOrders) {
          setOrders(JSON.parse(savedOrders));
        }

        if (savedAddresses) {
          setAddresses(JSON.parse(savedAddresses));
        }
      } catch (error) {
        console.log(error);
      } finally {
        setReady(true);
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    if (ready) {
      AsyncStorage.setItem(
        "shoppe_orders",
        JSON.stringify(orders)
      ).catch(console.log);
    }
  }, [orders, ready]);

  useEffect(() => {
    if (ready) {
      AsyncStorage.setItem(
        "shoppe_addresses",
        JSON.stringify(addresses)
      ).catch(console.log);
    }
  }, [addresses, ready]);

  const addOrder = (
    items: CartItem[],
    total: number,
    address: string,
    paymentMethod: string
  ): Order => {
    const newOrder: Order = {
      id: Date.now().toString(),
      items: items.map((item) => ({ ...item })),
      total,
      date: new Date().toLocaleDateString("en-GB"),
      status: "Processing",
      address,
      paymentMethod,
    };

    setOrders((previous) => [newOrder, ...previous]);

    return newOrder;
  };

  const getOrder = (orderId: string) => {
    return orders.find((order) => order.id === orderId);
  };

  const cancelOrder = (orderId: string) => {
    setOrders((previous) =>
      previous.map((order) =>
        order.id === orderId &&
        order.status === "Processing"
          ? { ...order, status: "Cancelled" }
          : order
      )
    );
  };

  const addAddress = (address: Omit<Address, "id">) => {
    const newAddress: Address = {
      ...address,
      id: Date.now().toString(),
    };

    setAddresses((previous) => [
      ...previous,
      newAddress,
    ]);
  };

  const removeAddress = (addressId: string) => {
    setAddresses((previous) =>
      previous.filter(
        (address) => address.id !== addressId
      )
    );
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        addresses,
        addOrder,
        getOrder,
        cancelOrder,
        addAddress,
        removeAddress,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);

  if (!context) {
    throw new Error(
      "useOrders must be used inside OrderProvider"
    );
  }

  return context;
}