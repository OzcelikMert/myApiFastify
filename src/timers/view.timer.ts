import { DateLibrary } from "@library/variable/date";
import { ViewService } from "@services/db/view.service";

const checkOld = async () => {
  try {
    const dateEnd = new Date();
    DateLibrary.addDays(dateEnd, -7);

    const serviceResult = await ViewService.get({ dateEnd: dateEnd });

    if (serviceResult) {
      await ViewService.deleteMany({ dateEnd: dateEnd });
    }
  } catch (_e) {}
};

export const ViewTimer = {
  checkOld: checkOld,
};
