import { Readable } from "node:stream";

const convertToStream = (buffer: Buffer): Readable => {
  const readable = new Readable();
  readable._read = () => {};
  readable.push(buffer);
  readable.push(null);
  return readable;
};

export const BufferLibrary = {
  convertToStream,
};
