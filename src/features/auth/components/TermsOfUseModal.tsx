import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { ScrollArea } from "@/shared/components/ui/scroll-area";

interface TermsOfUseModalProps {
    open: boolean;
    onClose: () => void;
}

export const TermsOfUseModal = ({ open, onClose }: TermsOfUseModalProps) => {
    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl">
                <DialogHeader>
                    <DialogTitle className="text-xl">Termos de Uso</DialogTitle>
                    <p className="text-sm text-muted-foreground">Última atualização: Maio de 2026</p>
                </DialogHeader>

                <ScrollArea className="h-[60vh] pr-4">
                    <div className="space-y-6 text-sm leading-relaxed">

                        <section>
                            <h2 className="font-semibold text-base mb-2">1. Aceitação dos Termos</h2>
                            <p className="text-muted-foreground">
                              Ao criar uma conta ou acessar a plataforma Code Level, você concorda com estes Termos de Uso. Se não concordar com qualquer parte, não utilize a plataforma. <strong> A plataforma é recomendada para maiores de 14 anos. Usuários abaixo dessa idade devem utilizar o serviço sob supervisão de seus pais ou responsáveis legais</strong>.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-semibold text-base mb-2">2. Descrição do Serviço</h2>
                            <p className="text-muted-foreground">
                              O Code Level é uma plataforma educacional de código aberto voltada para o aprendizado de programação e desenvolvimento de software. O conteúdo é produzido pela comunidade e por instrutores credenciados, disponibilizado sob a licença CC BY-SA 4.0.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-semibold text-base mb-2">3. Cadastro e Conta</h2>
                            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                                <li>Você deve fornecer informações verdadeiras e mantê-las atualizadas.</li>
                                <li>É proibido criar contas para terceiros sem autorização.</li>
                                <li>Você é responsável pela confidencialidade da sua senha e por todas as atividades que ocorram na sua conta.</li>
                                <li>Contas inativas por mais de 12 meses poderão ser removidas mediante aviso prévio.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="font-semibold text-base mb-2">4. Conduta do Usuário</h2>
                            <p className="text-muted-foreground mb-2">É <strong className="text-foreground">proibido</strong>:</p>
                            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                                <li>Publicar conteúdo ofensivo, discriminatório ou ilegal.</li>
                                <li>Compartilhar materiais protegidos por direitos autorais sem autorização.</li>
                                <li>Tentar acessar indevidamente sistemas, servidores ou dados de outros usuários.</li>
                                <li>Usar a plataforma para fins comerciais não autorizados ou envio de SPAM.</li>
                                <li>Criar múltiplas contas para burlar restrições ou manipular o progresso na plataforma.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="font-semibold text-base mb-2">5. Propriedade Intelectual</h2>
                            <p className="text-muted-foreground">
                                O código-fonte da plataforma está licenciado sob a <strong className="text-foreground">AGPLv3</strong>. O conteúdo educacional (aulas, exercícios, materiais) está licenciado sob <strong className="text-foreground">CC BY-SA 4.0</strong>, exceto quando indicado de outra forma. Ao contribuir com conteúdo, você concede à plataforma licença para utilizá-lo sob os mesmos termos.
                            </p>
                            <p className="text-muted-foreground">
                              Ao contribuir com qualquer conteúdo (textos, códigos, comentários), você garante que possui os direitos autorais necessários para tal e concede à plataforma a licença irrevogável para utilizá-lo e distribuí-lo sob os mesmos termos. A Code Level não se responsabiliza por violações de direitos autorais cometidas por usuários.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-semibold text-base mb-2">6. Privacidade e Proteção de dados</h2>
                            <p className="text-muted-foreground">
                                Coletamos apenas os dados necessários para o funcionamento da plataforma (nome, e-mail, progresso de aprendizado), tratados em conformidade com a LGPD. Seus dados não são vendidos ou compartilhados com terceiros. O progresso e certificados ficam vinculados à sua conta e podem ser excluídos permanentemente mediante solicitação do usuário.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-semibold text-base mb-2">7. Certificados</h2>
                            <p className="text-muted-foreground">
                                Os certificados emitidos pelo Code Level são documentos de conclusão de curso na plataforma e não possuem validade legal como certificados de instituições de ensino regulamentadas pelo MEC.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-semibold text-base mb-2">8. Limitação de Responsabilidade</h2>
                            <p className="text-muted-foreground">
                              A plataforma é fornecida "como está", sem garantias de disponibilidade ininterrupta ou ausência de erros. Não nos responsabilizamos por:
                              <ul>
                                <li>Danos decorrentes do uso indevido da plataforma.</li>
                                <li>Perda de dados por falha técnica alheia ao nosso controle.</li>
                                <li>Decisões profissionais ou acadêmicas tomadas com base no conteúdo disponível.</li>
                                <li>Conteúdos, links ou códigos maliciosos publicados por terceiros nas áreas comunitárias da plataforma.</li>
                              </ul>
                            </p>
                        </section>

                        <section>
                            <h2 className="font-semibold text-base mb-2">9. Alterações nos Termos</h2>
                            <p className="text-muted-foreground">
                              Estes termos podem ser atualizados periodicamente. Os usuários serão notificados por e-mail com pelo menos 15 dias de antecedência em caso de mudanças substanciais. O uso continuado da plataforma após a data de vigência implica a aceitação das novas condições.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-semibold text-base mb-2">10. Lei Aplicável</h2>
                            <p className="text-muted-foreground">
                              Estes termos são regidos pela legislação brasileira, em especial pelo Marco Civil da Internet (Lei 12.965/2014) e pela Lei Geral de Proteção de Dados (Lei 13.709/2018 — LGPD). Fica eleito o Foro da Comarca de Natal/RN para dirimir quaisquer controvérsias oriundas deste termo.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-semibold text-base mb-2">11. Contato</h2>
                            <p className="text-muted-foreground">
                                Dúvidas sobre estes termos podem ser enviadas para <strong className="text-foreground">contato@codelevel.club</strong>.
                            </p>
                        </section>

                    </div>
                </ScrollArea>
            </DialogContent>
        </Dialog>
    );
};
