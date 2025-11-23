import Case from "../models/Case.js";

export const getCases = async (req, res, next) => {
  try {
    const cases = await Case.find()
      .populate("customer_id", "name status")
      .populate("assigned_to", "username role");
    res.json(cases);
  } catch (err) {
    next(err);
  }
};

export const createCase = async (req, res, next) => {
  try {
    const newCase = await Case.create(req.body);
    res.status(201).json(newCase);
  } catch (err) {
    next(err);
  }
};

export const updateCase = async (req, res, next) => {
  try {
    const updated = await Case.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updated) return res.status(404).json({ message: "Case not found" });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};
