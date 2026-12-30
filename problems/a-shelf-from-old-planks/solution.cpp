#include <bits/stdc++.h>
using namespace std;

map<int, int> planks;
vector<int> chosen;
bool found = false;

void search(map<int, int>::iterator kind, int missing) {
    if (!missing) {
        found = true;
        for (size_t i = 0; i < chosen.size(); i++) cout << (i ? " " : "") << chosen[i];
        cout << '\n';
        return;
    }
    if (kind == planks.end() || kind->first > missing) return;
    auto [length, count] = *kind;
    int used = min(count, missing / length);
    chosen.insert(chosen.end(), used, length);
    for (int left = used; left >= 0; left--) {
        search(next(kind), missing - left * length);
        if (left) chosen.pop_back();
    }
}

int main() {
    int n, shelf;
    cin >> n >> shelf;
    while (n--) {
        int plank;
        cin >> plank;
        planks[plank]++;
    }
    search(planks.begin(), shelf);
    if (!found) cout << "none\n";
}
