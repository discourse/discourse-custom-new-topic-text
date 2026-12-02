# frozen_string_literal: true

RSpec.describe "Custom new topic text" do
  fab!(:user) { Fabricate(:user, refresh_auto_groups: true) }
  fab!(:category) { Fabricate(:category, slug: "feedback") }
  fab!(:topic) { Fabricate(:topic, category:) }

  before do
    upload_theme_or_component
    sign_in(user)
  end

  it "uses the category's text on the create topic button" do
    visit("/c/feedback/#{category.id}")
    expect(page).to have_css("#create-topic", text: "Give Feedback")
  end
end
