import type { FastifyInstance, FastifyRequest, RouteOptions } from "fastify";
import { IApiResponserMethod, SecureUtil } from "./secure.util";
import { IEndPointPermission, IEndPointPermissionFunc } from "types/constants/endPoint.permissions";
import { SessionAuthMiddleware } from "@middlewares/validates/sessionAuth.middleware";
import { PermissionMiddleware } from "@middlewares/validates/permission.middleware";
import { ZodType } from "zod";
import { RequestMiddleware } from "@middlewares/validates/request.middleware";

type IRouterMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

type IRouterMiddleware = IApiResponserMethod<unknown, FastifyRequest>;

type IRouterController<T = unknown> = IApiResponserMethod<T, FastifyRequest>;

type IRouterOptions = Omit<RouteOptions, "method" | "url" | "handler" | "preHandler" | "schema"> & {
  auth?: boolean;
  permission?: IEndPointPermission | IEndPointPermissionFunc;
  middlewares?: IRouterMiddleware[];
  schema?: ZodType;
  controller: IRouterController<any>;
  preHandler?: RouteOptions["preHandler"];
};

export class RouterUtil {
  constructor(private readonly fastify: FastifyInstance) {}

  private createRoute(method: IRouterMethod, url: string, options: IRouterOptions): void {
    const { auth, permission, schema, middlewares = [], controller, preHandler, ...routeOptions } = options;

    const nativePreHandlers = preHandler
      ? Array.isArray(preHandler)
        ? preHandler
        : [preHandler]
      : [];

    const securePreHandlers: IRouterMiddleware[] = [];

    if(schema) {
      securePreHandlers.push(RequestMiddleware.check(schema));
    }

    if (auth || permission) {
      securePreHandlers.push(SessionAuthMiddleware.check);
    }
    if (permission) {
      securePreHandlers.push(PermissionMiddleware.check(permission));
    }

    securePreHandlers.push(...middlewares);

    this.fastify.route({
      ...routeOptions,
      method,
      url,
      preHandler: [
        ...nativePreHandlers,
        ...securePreHandlers.map((middleware) => SecureUtil.apiMiddleware(middleware)),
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
