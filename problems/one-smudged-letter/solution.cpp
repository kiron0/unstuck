#include <bits/stdc++.h>
using namespace std;

vector<int> common(const string& text) {
    int n = text.size();
    vector<int> fit(n);
    for (int i = 1, start = 0, finish = 0; i < n; i++) {
        if (i < finish) fit[i] = min(fit[i - start], finish - i);
        while (i + fit[i] < n && text[fit[i]] == text[i + fit[i]]) fit[i]++;
        if (i + fit[i] > finish) {
            start = i;
            finish = i + fit[i];
        }
    }
    return fit;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string word, diary;
    cin >> word >> diary;
    int size = word.size(), places = diary.size() - size + 1;

    vector<int> before = common(word + "#" + diary);
    reverse(word.begin(), word.end());
    reverse(diary.begin(), diary.end());
    vector<int> after = common(word + "#" + diary);

    int exact = 0, smudged = 0;
    for (int place = 0; place < places; place++) {
        int first = before[size + 1 + place];
        if (first == size) exact++;
        else if (first + after[size + places - place] == size - 1) smudged++;
    }
    cout << exact << ' ' << smudged << '\n';
}
