import { Response, NextFunction } from "express";
import { AuthedRequest } from "../../middleware/auth";
import { checkoutSchema } from "./schema";
import * as orderService from "./service";

export async function checkout(
  req: AuthedRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const { items } = checkoutSchema.parse(req.body);
    const order = await orderService.checkout(req.user!.id, items);
    const checkoutUrl = await orderService.createCheckoutSession(order);
    res.status(201).json({ ...order, checkoutUrl });
  } catch (err) {
    next(err);
  }
}

export async function cancelOrderHandler(
  req: AuthedRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const order = await orderService.cancelOrder(
      req.user!.id,
      req.params.id as string,
    );
    res.json(order);
  } catch (err) {
    next(err);
  }
}

export async function retryCheckoutHandler(
  req: AuthedRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const checkoutUrl = await orderService.retryCheckout(
      req.user!.id,
      req.params.id as string,
    );
    res.json({ checkoutUrl });
  } catch (err) {
    next(err);
  }
}

export async function listMine(
  req: AuthedRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const orders = await orderService.listUserOrders(req.user!.id);
    res.json(orders);
  } catch (err) {
    next(err);
  }
}
