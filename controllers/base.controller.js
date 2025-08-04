export class BaseController {
    constructor(Model, modelName) {
        this.Model = Model;
    }

    getItems = async (req, res, next) => {
        try {
            const items = await this.Model.findAll();
            res.json(items);
        } catch (err) {
            next(err);
        }
    };

    getItem = async (req, res, next) => {
        try {
            const item = await this.Model.findByPk(req.params.id);
            if (!item) return res.status(404).json({ message: `${this.Model.name} ${req.params.id} not found` });
            res.json(item);
        } catch (err) {
            next(err);
        }
    };


    createItem = async (req, res, next) => {
        try {
            const item = await this.Model.create(req.body);
            res.status(201).json(item);
        } catch (err) {
            next(err);
        }
    };

    updateItem = async (req, res, next) => {
        try {
            const item = await this.Model.findByPk(req.params.id);
            if (!item) return res.status(404).json({ message: `${this.Model.name} not found` });
            await item.update(req.body);
            res.json(item);
        } catch (err) {
            next(err);
        }
    };

    deleteItem = async (req, res, next) => {
        try {
            const item = await this.Model.findByPk(req.params.id);
            if (!item) return res.status(404).json({ message: `${this.Model.name} not found` });
            await item.destroy();
            res.json({ message: `${this.Model.name} deleted` });
        } catch (err) {
            next(err);
        }
    };
}