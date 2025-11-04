import { Page, expect } from '@playwright/test';

export class DatepickerPage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async selectCommonDatePickerDateFromToday(numberOfDDaysFromToday: number) {
    const calendarInputField = this.page.getByPlaceholder('Form Picker');
    await calendarInputField.click();
    const dateToAssert = await this.selectDateInTheCalendar(numberOfDDaysFromToday);
    await expect(calendarInputField).toHaveValue(dateToAssert);
  }

  async selectDatepickerWithRangeFromToday(startDayFromToday: number, endDayFromToday: number) {
    const calendarInputField = this.page.getByPlaceholder('Range Picker');
    await calendarInputField.click();
    const dayToAssertStart = await this.selectDateInTheCalendar(startDayFromToday);
    const dayToAssertEnd = await this.selectDateInTheCalendar(endDayFromToday);
    await expect(calendarInputField).toHaveValue(`${dayToAssertStart} - ${dayToAssertEnd}`);

  }

  private async selectDateInTheCalendar(numberOfDDaysFromToday: number) {
    let date = new Date();
    date.setDate(date.getDate() + numberOfDDaysFromToday);
    const expectedDate = date.getDate().toString();
    const expectedMonthShort = date.toLocaleString('En-US', { month: 'short' });
    const expectedMonthLong = date.toLocaleString('En-US', { month: 'long' });
    const expectedYear = date.getFullYear();
    const dateToAssert = `${expectedMonthShort} ${expectedDate}, ${expectedYear}`;

    let calendarMonthAndYear = await this.page.locator('nb-calendar-view-mode').textContent();
    const expectedMonthAndYear = ` ${expectedMonthLong} ${expectedYear}`;

    while (!calendarMonthAndYear?.includes(expectedMonthAndYear)) {
      await this.page.locator('nb-calendar-pageable-navigation [data-name="chevron-right"]').click();
      calendarMonthAndYear = await this.page.locator('nb-calendar-view-mode').textContent();
    }
     const dayCell = this.page.locator('[class="day-cell ng-star-inserted"]')
        const rangeCell = this.page.locator('[class="range-cell day-cell ng-star-inserted"]')
        if(await dayCell.first().isVisible()){
            await dayCell.getByText(expectedDate, {exact: true}).click()
        } else {
            await rangeCell.getByText(expectedDate, {exact: true}).click()
        }
    return dateToAssert;
  }
}
