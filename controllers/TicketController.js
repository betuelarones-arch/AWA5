const TicketService = require("../services/TicketService");
const service = new TicketService();

exports.create = (req, res) => {
    const ticket = service.createTicket(req.body);
    res.status(201).json(ticket);
};

exports.list = (req, res) => {
    const { page, limit } = req.query;
    res.status(200).json(service.list(page, limit));
};

exports.assign = (req, res) => {
    const { id } = req.params;
    const { user } = req.body;
    const ticket = service.assignTicket(id, user);
    if (!ticket) return res.status(404).json({ error: "Ticket no encontrado" });
    res.status(200).json(ticket);
};

exports.changeStatus = (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    const ticket = service.changeStatus(id, status);
    if (!ticket) return res.status(404).json({ error: "Ticket no encontrado" });
    res.status(200).json(ticket);
};

exports.delete = (req, res, next) => {
    try {
        service.deleteTicket(req.params.id);
        res.status(200).json({ message: "Ticket eliminado correctamente" });
    } catch (err) {
        next(err);
    }
};

exports.getNotifications = (req, res) => {
    const { id } = req.params;
    const ticket = service.repo.findById(id);
    if (!ticket) return res.status(404).json({ error: "Ticket no encontrado" });

    const history = service.notificationService.getHistoryByTicket(id);
    res.status(200).json(history);
};
