#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    size_t n, m;
    cin >> n >> m;
    vector<int> needs(n), coats(m);
    for (int &need : needs) cin >> need;
    for (int &coat : coats) cin >> coat;
    sort(needs.begin(), needs.end());
    sort(coats.begin(), coats.end());

    size_t dressed = 0;
    for (int coat : coats)
        if (dressed < n && coat >= needs[dressed]) dressed++;
    cout << dressed << '\n';
}
