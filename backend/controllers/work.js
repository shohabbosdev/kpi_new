import WorkSchema from "../models/Work";

export const createWork = async (req, res) => {
  try {
    const { sector_item } = req.body;
    const workExists = await WorkSchema.exists({
      user: req.userId,
      sector_item,
    });
    if (workExists) {
      return res.status(400).json({ msg: "Work already exists!" });
    }
    const doc = new WorkSchema({ ...req.body, user: req.userId });
    await doc.save();

    await doc.populate(["sector", "sector_item", "user"]);

    return res.json(doc);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't create work",
    });
  }
};

export const getWorks = async (req, res) => {
  const { limit, page, ...params } = req.query;
  const n_page = parseInt(page) - 1 || 0;
  for (let key in params) {
    if (!params[key]) {
      delete params[key];
    }
  }
  if (!params.capacity) {
    params.user = req.userId;
  }
  try {
    const [works, total] = await Promise.all([
      WorkSchema.find(params)
        .limit(limit)
        .skip(n_page * limit)
        .populate(["sector", "sector_item", "user"])
        .exec(),
      WorkSchema.countDocuments(params),
    ]);

    res.json({ works, total });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't get works",
    });
  }
};

export const getOneWork = async (req, res) => {
  try {
    const { id } = req.params;
    const work = await WorkSchema.findOne({ _id: id })
      .populate(["sector", "sector_item"])
      .exec();
    if (!work) {
      return res.status(404).json({
        msg: "Work not found",
      });
    }
    res.status(200).json(work);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't get work",
    });
  }
};

export const deleteWork = async (req, res) => {
  try {
    const { id } = req.params;
    WorkSchema.findOneAndDelete({ _id: id }, (err, doc) => {
      if (!doc) {
        return res.status(404).json({
          msg: "Work not found",
        });
      }
      if (err) {
        console.log(err);
        return res.status(500).json({
          msg: "Can't delete work",
        });
      }
      res.json({
        success: true,
      });
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't delete work",
    });
  }
};

export const updateWork = async (req, res) => {
  try {
    const { id } = req.params;
    const work = await WorkSchema.findOneAndUpdate({ _id: id }, req.body, {
      new: true,
    });
    if (!work) {
      return res.status(404).json({
        msg: "Work not found",
      });
    }

    return res.json({
      success: true,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't update work",
    });
  }
};
