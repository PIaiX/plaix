export function DonutChart() {
  return (
    <div className="donut-layout">
      <div className="donut-labels donut-labels--left">
        <span>За сложной технической разработкой</span>
        <span>За реализацией оригинальной идеи</span>
      </div>
      <div className="donut" role="img" aria-label="100+ реализованных проектов: повторные обращения, рекомендации, сложная разработка и оригинальные идеи">
        <div className="donut-center">
          <strong>100+</strong>
          <span>реализованных проектов</span>
        </div>
      </div>
      <div className="donut-labels donut-labels--right">
        <span>Повторно</span>
        <span>По рекомендации</span>
      </div>
    </div>
  );
}
