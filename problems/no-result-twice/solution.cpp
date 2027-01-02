#include <array>
#include <iostream>
#include <map>
#include <vector>
using namespace std;

vector<array<int, 3>> wishes;
vector<int> owner, asked_by;

bool find_result(int card, int round) {
    for (int result : wishes[card]) {
        if (owner[result] < 0) {
            owner[result] = card;
            return true;
        }
    }
    for (int result : wishes[card]) {
        if (asked_by[result] == round) continue;
        asked_by[result] = round;
        if (find_result(owner[result], round)) {
            owner[result] = card;
            return true;
        }
    }
    return false;
}

int main() {
    int n;
    cin >> n;
    map<long long, int> numbers;
    for (int i = 0; i < n; i++) {
        long long a, b;
        cin >> a >> b;
        array<int, 3> list;
        int place = 0;
        for (long long result : {a + b, a - b, a * b})
            list[place++] = numbers.try_emplace(result, int(numbers.size())).first->second;
        wishes.push_back(list);
    }
    owner.assign(numbers.size(), -1);
    asked_by.assign(numbers.size(), -1);
    int used = 0;
    for (int card = 0; card < n; card++) used += find_result(card, card);
    cout << used << "\n";
}
