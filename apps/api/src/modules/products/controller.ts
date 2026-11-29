import { Response, NextFunction } from "express";
import { AuthedRequest } from "../../middleware/auth";
import {
  createProductSchema,
  updateProductSchema,
  listProductsQuerySchema,
  createReviewSchema,
} from "./schema";
import * as productService from "./service";
import { AppError } from "../../middleware/errorHandler";

export async function list(
  req: AuthedRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const query = listProductsQuerySchema.parse(req.query);
    res.json(await productService.listProducts(query));
  } catch (err) {
    next(err);
  }
}

export async function search(
  req: AuthedRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const q = String(req.query.q ?? "");
    const results = await productService.searchProducts(q);
    res.json(results);
  } catch (err) {
    next(err);
  }
}

export async function get(
  req: AuthedRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const id = req.params.id as string;
    const product = await productService.getProduct(id);
    if (!product) throw new AppError(404, "PRODUCT_NOT_FOUND");
    res.json(product);
  } catch (err) {
    next(err);
  }
}

export async function recommendations(
  req: AuthedRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const id = req.params.id as string;
    res.json(await productService.getRecommendations(id));
  } catch (err) {
    next(err);
  }
}

export async function listReviews(
  req: AuthedRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const id = req.params.id as string;
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 10);
    res.json(await productService.listReviews(id, page, limit));
  } catch (err) {
    next(err);
  }
}

export async function createReview(
  req: AuthedRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const id = req.params.id as string;
    const userId = req.user!.id;
    const data = createReviewSchema.parse(req.body);
    const review = await productService.createReview(id, userId, data);
    res.status(201).json(review);
  } catch (err) {
    next(err);
  }
}

export async function create(
  req: AuthedRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const data = createProductSchema.parse(req.body);
    const product = await productService.createProduct(data);
    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
}

export async function update(
  req: AuthedRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const id = req.params.id as string;
    const data = updateProductSchema.parse(req.body);
    const product = await productService.updateProduct(id, data);
    res.json(product);
  } catch (err) {
    next(err);
  }
}

export async function remove(
  req: AuthedRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const id = req.params.id as string;
    await productService.deleteProduct(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
