const { v4: uuidv4 } = require("uuid");
const NotificationRepository = require("../repositories/NotificationRepository");
const EmailService = require("../services/EmailService");

class NotificationService {
    constructor() {
        this.repo = new NotificationRepository();
        this.emailService = new EmailService();
    }

    async create(type, message, ticketId) {
        const notification = {
            id: uuidv4(),
            type,
            message,
            status: "pending",
            ticketId
        };

        if (type == "email") {
            console.log(" Enviando correo...");

            await this.emailService.sendEmail({
                to: "betuel.arones@tecsup.edu.pe",
                subject: "API RESTful - Alertas del sistema de Tickets",
                htmlBody: `
                <div style="font-family: Arial, sans-serif; line-height: 1.6;">
                    <h2 style="color: #2c3e50;">🔔 Notificación del Sistema de Tickets</h2>
                    
                    <p>Estimado usuario,</p>

                    <p>
                        Se ha generado una nueva notificación dentro del sistema de gestión de tickets.
                        A continuación, se detallan los datos correspondientes:
                    </p>

                    <ul>
                        <li><strong>Mensaje:</strong> ${message}</li>
                        <li><strong>ID del Ticket:</strong> ${ticketId}</li>
                        <li><strong>Estado:</strong> Pendiente</li>
                    </ul>

                    <p>
                        Le recomendamos revisar el sistema a la brevedad para dar seguimiento al caso
                        y tomar las acciones necesarias.
                    </p>

                    <p>
                        Este mensaje ha sido generado automáticamente por la API RESTful del sistema.
                        Por favor, no responda directamente a este correo.
                    </p>

                    <hr/>

                    <p style="font-size: 12px; color: #7f8c8d;">
                        © 2026 Sistema de Gestión de Tickets - Todos los derechos reservados.
                    </p>
                </div>
            `
            });
        }

        return this.repo.save(notification);
    }

    list() {
        return this.repo.findAll();
    }

    getHistoryByTicket(ticketId) {
        return this.repo.findManyBy("ticketId", ticketId);
    }

}
module.exports = NotificationService;