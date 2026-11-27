import type {
  FastifyInstance,
  FastifyRequest,
  RouteOptions,
} from "fastify";
import { IApiResponserMethod, SecureUtil } from "./secure.util";

type IRouterMethod =
  | "GET"
  | "POST"
  | "PUT"
  | "PATCH"
  | "DELETE";

type IRouterMiddleware = IApiResponserMethod<unknown, FastifyRequest>;

type IRouterController<T = unknown> = IApiResponserMethod<T, FastifyRequest>;

type IRouterOptions = Omit<
  RouteOptions,
  "method" | "url" | "handler" | "preHandler"
> & {
  middlewares?: IRouterMiddleware[];
  controller: IRouterController<any>;
  preHandler?: RouteOptions["preHandler"];
};

export class RouterUtil {
  constructor(private readonly fastify: FastifyInstance) {}

  private createRoute(
    method: IRouterMethod,
    url: string,
    options: IRouterOptions,
  ): void {
    const {
      middlewares = [],
      controller,
      preHandler,
      ...routeOptions
    } = options;

    const nativePreHandlers = preHandler
      ? Array.isArray(preHandler)
        ? preHandler
        : [preHandler]
      : [];

    this.fastify.route({
      ...routeOptions,
      method,
      url,
      preHandler: [
        ...nativePreHandlers,
        ...middlewares.map((middleware) =>
          SecureUtil.apiMiddleware(middleware),
        ),
      ],
      handler: SecureUtil.apiController(controller),
    });
  }

  get(url: string, options: IRouterOptions): void {
    this.createRoute("GET", url, options);
  }

  post(url: string, options: IRouterOptions): void {
    this.createRoute("POST", url, options);
  }

  put(url: string, options: IRouterOptions): void {
    this.createRoute("PUT", url, options);
  }

  patch(url: string, options: IRouterOptions): void {
    this.createRoute("PATCH", url, options);
  }

  delete(url: string, options: IRouterOptions): void {
    this.createRoute("DELETE", url, options);
  }
}