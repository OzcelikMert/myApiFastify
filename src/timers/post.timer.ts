import { StatusId } from "@constants/status";
import { PostService } from "@services/db/post.service";

const checkIsPending = async () => {
  try {
    const date = new Date();
    const serviceResult = await PostService.getMany({
      statusId: StatusId.Pending,
      dateStart: date,
    });

    if (serviceResult.length > 0) {
      await PostService.updateStatusMany({
        _id: serviceResult.map((item) => item._id.toString()),
        statusId: StatusId.Active,
      });
    }
  } catch (_e) {}
};

export const PostTimer = {
  checkIsPending: checkIsPending,
};
