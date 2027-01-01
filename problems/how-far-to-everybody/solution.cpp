#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<long long, int>> friends(n);
    long long after = 0;
    for (int i = 0; i < n; i++) {
        cin >> friends[i].first;
        friends[i].second = i;
        after += friends[i].first;
    }
    sort(friends.begin(), friends.end());

    vector<long long> answers(n);
    long long before = 0;
    for (int i = 0; i < n; i++) {
        auto [place, number] = friends[i];
        after -= place;
        answers[number] = place * i - before + after - place * (n - 1 - i);
        before += place;
    }
    for (int i = 0; i < n; i++) cout << answers[i] << (i + 1 < n ? ' ' : '\n');
}
