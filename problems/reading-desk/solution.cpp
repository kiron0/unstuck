#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    list<int> desk;
    unordered_map<int, list<int>::iterator> place;
    while (n--) {
        int book, leaving = 0;
        cin >> book;
        auto found = place.find(book);
        if (found != place.end()) {
            desk.splice(desk.end(), desk, found->second);
        } else {
            if ((int)desk.size() == k) {
                leaving = desk.front();
                desk.pop_front();
                place.erase(leaving);
            }
            desk.push_back(book);
            place[book] = prev(desk.end());
        }
        cout << leaving << '\n';
    }
}
