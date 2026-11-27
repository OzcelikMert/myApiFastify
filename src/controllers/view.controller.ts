import { Config } from "@configs/index";
import type { WebSocket } from "@fastify/websocket";
import { ApiResult } from "@library/api/result";
import { DateLibrary } from "@library/variable/date";
import { ViewService } from "@services/db/view.service";
import type { IApiResponserMethod } from "@utils/secure.util";
import type { FastifyRequest } from "fastify";
import type { IViewGetTotalResultService } from "types/services/db/view.service";

const sendVisitorCount = (connection?: WebSocket) => {
  const apiResult = new ApiResult<number>();
  apiResult.data = Config.visitorCount;
  if (connection) {
    connection.send(JSON.stringify(apiResult));
  } else {
    for (const onlineUser of Config.onlineUsers) {
      onlineUser.connection.send(JSON.stringify(apiResult));
    }
  }
};

const getNumber: IApiResponserMethod<{
  averageTotal: number;
  weeklyTotal: number;
}> = async (req, apiResult) => {
  const dateStart = new Date();
  DateLibrary.addDays(dateStart, -7);
  const serviceResult = await ViewService.getTotalWithDate({
    dateStart: dateStart,
  });
  let total = 0;
  for (const data of serviceResult) {
    total += data.total;
  }
  const averageTotal = Math.ceil(total / 7);
  const weeklyTotal = total;
  apiResult.data = {
    averageTotal: averageTotal,
    weeklyTotal: weeklyTotal,
  };
};

const getStatistics: IApiResponserMethod<{
  day: IViewGetTotalResultService[];
  country: IViewGetTotalResultService[];
}> = async (req, apiResult) => {
  const dateStart = new Date();
  DateLibrary.addDays(dateStart, -7);
  apiResult.data = {
    day: await ViewService.getTotalWithDate({ dateStart: dateStart }),
    country: await ViewService.getTotalWithCountry({ dateStart: dateStart }),
  };
};

const webSocketLiveVisitorCount = async (connection: WebSocket, _req: FastifyRequest) => {
  Config.visitorCount += 1;
  sendVisitorCount();

  connection.on("close", () => {
    Config.visitorCount = Config.visitorCount > 0 ? Config.visitorCount - 1 : 0;
    sendVisitorCount();
  });
};

const webSocketOnlineUsers = async (connection: WebSocket, req: FastifyRequest) => {
  const ip = req.ip;
  const date = new Date();

  Config.onlineUsers.push({
    ip,
    _id: req.sessionAuth!.user!.userId,
    createdAt: date,
    connection,
  });

  sendVisitorCount(connection);

  connection.on("close", () => {
    Config.onlineUsers = Config.onlineUsers.filter((item) => item.connection !== connection);
  });
};

export const ViewController = {
  getNumber: getNumber,
  getStatistics: getStatistics,
  webSocketLiveVisitorCount,
  webSocketOnlineUsers,
};
